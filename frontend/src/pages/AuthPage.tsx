import React, { useState } from 'react';
import { Eye, EyeOff, CheckCircle } from 'lucide-react';
import { useLogin, useRegister } from '@/hooks/useAuth';
import {
  Container, Card, Title, Form, InputGroup, Input,
  TogglePasswordButton, Button, ToggleText, ErrorMsg
} from '@/styles/AuthPage.styles';
import {
  Overlay, Backdrop, ModalCard, ModalBody, IconCircle,
  ModalTitle, ModalDescription, ModalFooter, LoginButton
} from '@/styles/SuccessModal.styles';

const fields = [
  { name: 'name', type: 'text', placeholder: 'Name', signupOnly: true },
  { name: 'email', type: 'email', placeholder: 'Email' },
  { name: 'password', type: 'password', placeholder: 'Password', isPassword: true },
] as const;

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const loginMutation = useLogin();
  const registerMutation = useRegister();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        await loginMutation.mutateAsync({ email: formData.email, password: formData.password });
      } else {
        await registerMutation.mutateAsync(formData);
        setShowSuccessModal(true);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'An error occurred');
    }
  };

  const handleGoToLogin = () => {
    setShowSuccessModal(false);
    setIsLogin(true);
    setFormData({ name: '', email: '', password: '' });
  };

  return (
    <Container>
      <Card>
        <Title>{isLogin ? 'Login' : 'Sign Up'}</Title>
        <Form onSubmit={handleSubmit}>
          {fields
            .filter(f => !('signupOnly' in f && f.signupOnly && isLogin))
            .map(({ name, type, placeholder, ...rest }) => (
              <InputGroup key={name}>
                <Input
                  type={'isPassword' in rest && rest.isPassword ? (showPassword ? 'text' : 'password') : type}
                  name={name}
                  placeholder={placeholder}
                  value={formData[name as keyof typeof formData]}
                  onChange={e => setFormData({ ...formData, [name]: e.target.value })}
                  required
                />
                {'isPassword' in rest && rest.isPassword && (
                  <TogglePasswordButton
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </TogglePasswordButton>
                )}
              </InputGroup>
            ))}
          {error && <ErrorMsg>{error}</ErrorMsg>}
          <Button type="submit">{isLogin ? 'Login' : 'Sign Up'}</Button>
        </Form>
        <ToggleText onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Login'}
        </ToggleText>
      </Card>

      {showSuccessModal && (
        <Overlay>
          <Backdrop onClick={handleGoToLogin} />
          <ModalCard>
            <ModalBody>
              <IconCircle>
                <CheckCircle size={28} />
              </IconCircle>
              <ModalTitle>Registration Successful!</ModalTitle>
              <ModalDescription>
                Your account has been created successfully. Please login with your credentials to continue.
              </ModalDescription>
            </ModalBody>
            <ModalFooter>
              <LoginButton onClick={handleGoToLogin}>Go to Login</LoginButton>
            </ModalFooter>
          </ModalCard>
        </Overlay>
      )}
    </Container>
  );
};

export default AuthPage;
