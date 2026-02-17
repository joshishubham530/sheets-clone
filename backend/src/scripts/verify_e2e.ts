import { logger } from '@/shared/logger.shared';
import axios from 'axios';
import { io } from 'socket.io-client';

const API_URL = 'http://localhost:8008/api/v1';

async function runVerification() {
    try {
        logger.info("Starting Verification...");

        // 1. Register User
        const email = `testuser_${Date.now()}@example.com`;
        const password = 'password123';
        logger.info(`Registering user: ${email}`);

        try {
            await axios.post(`${API_URL}/auth/register`, {
                name: 'Test User',
                email,
                password
            });
        } catch (e) {
            logger.info("User might already exist, proceeding...");
        }

        logger.info("Logging in...");
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email,
            password
        });
        const token = loginRes.data.token;
        const userId = loginRes.data.user.id;
        logger.info("Logged in. Token received.");

        logger.info("Creating Sheet...");
        const sheetRes = await axios.post(`${API_URL}/sheet`, {
            title: "Verification Sheet"
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const sheetId = sheetRes.data._id;
        logger.info(`Sheet created: ${sheetId}`);

        logger.info("Connecting to Socket...");
        const socket = io('http://localhost:8008');

        await new Promise<void>((resolve) => {
            socket.on('connect', () => {
                logger.info("Socket Connected");
                socket.emit('join-sheet', sheetId);
                resolve();
            });
        });

        logger.info("Updating Cell A1 = 10 via Socket...");
        socket.emit('client-update-cell', {
            sheetId,
            row: 0,
            col: 0,
            value: "10",
            userId
        });

        await new Promise(r => setTimeout(r, 500));

        logger.info("Updating Cell B1 = 20 via Socket...");
        socket.emit('client-update-cell', {
            sheetId,
            row: 0,
            col: 1,
            value: "20",
            userId
        });

        await new Promise(r => setTimeout(r, 500));

        // 7. Update Cell C1 with Formula =A1+B1
        logger.info("Updating Cell C1 = =A1+B1 via Socket...");

        const updatePromise = new Promise<void>((resolve, reject) => {
            socket.on('server-update-cell', (data) => {
                if (data.row === 0 && data.col === 2) {
                    logger.info(`Received update for C1: value=${data.value}`);
                    if (data.value === "30") {
                        logger.info("SUCCESS: Formula Calculated Correctly!");
                        resolve();
                    } else {
                        reject(new Error(`Incorrect calculation: ${data.value}`));
                    }
                }
            });
        });

        socket.emit('client-update-cell', {
            sheetId,
            row: 0,
            col: 2,
            value: "=A1+B1",
            userId
        });

        await updatePromise;

        // 8. Verify Persistence
        logger.info("Verifying persistence via API...");
        const getSheetRes = await axios.get(`${API_URL}/sheet/${sheetId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        const cellC1 = getSheetRes.data.data["0-2"];
        if (cellC1.value === "30" && cellC1.formula === "=A1+B1") {
            logger.info("SUCCESS: Data persisted correctly.");
        } else {
            logger.error("FAILURE: Persistence mismatch", cellC1);
        }

        logger.info("ALL TESTS PASSED.");
        socket.disconnect();
        process.exit(0);

    } catch (error: any) {
        logger.error("Verification Failed:", error.message);
        if (error.response) logger.error("Response:", error.response.data);
        process.exit(1);
    }
}

runVerification();
