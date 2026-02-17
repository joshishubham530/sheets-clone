import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';

/* ── Animations ─────────────────────────────────────────── */

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* ── Page Layout ────────────────────────────────────────── */

export const Page = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
`;

/* ── Top Bar ────────────────────────────────────────────── */

export const TopBar = styled.header`
  background: linear-gradient(135deg, #1a73e8 0%, #1557b0 100%);
  color: white;
  padding: 0 32px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 8px rgba(26, 115, 232, 0.25);
  position: sticky;
  top: 0;
  z-index: 30;
`;

export const TopBarLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const LogoImg = styled.img`
  width: 28px;
  height: 28px;
  filter: brightness(10);
`;

export const AppName = styled.span`
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.3px;
`;

export const TopBarRight = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const UserChip = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255, 0.15);
  padding: 5px 14px 5px 6px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
`;

export const Avatar = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(255,255,255,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
`;

export const LogoutButton = styled.button`
  padding: 6px 16px;
  background: rgba(255,255,255,0.15);
  color: white;
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
  &:hover {
    background: rgba(255,255,255,0.25);
  }
`;

/* ── Hero / Create Section ──────────────────────────────── */

export const Hero = styled.section`
  background: linear-gradient(180deg, #e8f0fe 0%, #f8f9fa 100%);
  padding: 40px 32px 32px;
  text-align: center;
`;

export const HeroTitle = styled.h1`
  font-size: 26px;
  font-weight: 700;
  color: #202124;
  margin: 0 0 6px;
`;

export const HeroSub = styled.p`
  color: #5f6368;
  font-size: 14px;
  margin: 0 0 24px;
`;

export const CreateButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 28px;
  background: #1a73e8;
  color: white;
  border: none;
  border-radius: 24px;
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(26, 115, 232, 0.3);
  transition: all 0.2s;
  &:hover {
    background: #1557b0;
    box-shadow: 0 4px 14px rgba(26, 115, 232, 0.4);
    transform: translateY(-1px);
  }
  &:active {
    transform: translateY(0);
  }
`;

/* ── Content Area ───────────────────────────────────────── */

export const Content = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px 48px;
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 32px 0 16px;
`;

export const SectionIcon = styled.span`
  display: flex;
  align-items: center;
  color: #1a73e8;
`;

export const SectionTitle = styled.h2`
  font-size: 16px;
  font-weight: 600;
  color: #202124;
  margin: 0;
`;

export const SectionCount = styled.span`
  font-size: 13px;
  color: #5f6368;
  background: #e8eaed;
  padding: 2px 10px;
  border-radius: 10px;
  font-weight: 500;
`;

/* ── Card Grid ──────────────────────────────────────────── */

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
`;

export const SheetCard = styled(Link)`
  text-decoration: none;
  color: inherit;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  transition: all 0.2s ease;
  animation: ${fadeUp} 0.35s ease both;

  &:hover {
    border-color: #1a73e8;
    box-shadow: 0 6px 20px rgba(26, 115, 232, 0.12);
    transform: translateY(-3px);
  }
`;

export const CardThumbnail = styled.div`
  height: 110px;
  background: linear-gradient(135deg, #e8f0fe 0%, #d2e3fc 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
`;

export const GridLines = styled.div`
  width: 80%;
  height: 80%;
  border: 1px solid rgba(26, 115, 232, 0.15);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(3, 1fr);
  opacity: 0.7;

  & > span {
    border: 1px solid rgba(26, 115, 232, 0.1);
  }
`;

export const CardBody = styled.div`
  padding: 14px 16px;
`;

export const CardTitle = styled.h3`
  margin: 0 0 6px;
  font-size: 14px;
  font-weight: 600;
  color: #202124;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding-right: 28px;
`;

export const CardMeta = styled.div`
  font-size: 12px;
  color: #80868b;
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const CardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
`;

export const OwnerBadge = styled.span<{ $shared?: boolean }>`
  font-size: 11px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 4px;
  background: ${p => p.$shared ? '#fef7e0' : '#e6f4ea'};
  color: ${p => p.$shared ? '#b06000' : '#137333'};
`;

/* ── Empty State ────────────────────────────────────────── */

export const EmptyState = styled.div`
  text-align: center;
  padding: 48px 24px;
  color: #5f6368;
  border: 2px dashed #dadce0;
  border-radius: 12px;
  margin-top: 8px;
`;

export const EmptyIcon = styled.div`
  font-size: 40px;
  margin-bottom: 12px;
  opacity: 0.4;
`;

export const EmptyText = styled.p`
  margin: 0;
  font-size: 14px;
`;
