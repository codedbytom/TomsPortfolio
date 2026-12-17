import { useState, useEffect } from 'react';
import axios from 'axios';
import { Box, Button, Card, Group, Stack, Text, Title } from '@mantine/core';

const TestPage = () => {
    const [results, setResults] = useState({
        apiConnection: { status: 'pending', message: '' },
        databaseConnection: { status: 'pending', message: '' },
        sampleData: { status: 'pending', message: '' }
    });

    useEffect(() => {
        // Log all VITE environment variables
        console.log('All Vite env vars:', import.meta.env);
        console.log('API URL:', import.meta.env.VITE_API_URL_HTTP);
        console.log('Mode:', import.meta.env.MODE);
        console.log('Base URL:', import.meta.env.BASE_URL);
    }, []);

    const testApiConnection = async () => {
        try {
            const apiUrl = `${import.meta.env.VITE_API_URL_HTTP}/api/test/health`;
            console.log('Full API URL:', apiUrl);
            console.log('Environment:', import.meta.env.MODE);
            const response = await axios.get(apiUrl);
            setResults(prev => ({
                ...prev,
                apiConnection: {
                    status: 'success',
                    message: `API is reachable. Response: ${JSON.stringify(response.data)}`
                }
            }));
        } catch (error) {
            console.error('API call error:', error);
            setResults(prev => ({
                ...prev,
                apiConnection: {
                    status: 'error',
                    message: `Failed to connect to API: ${error.message}`
                }
            }));
        }
    };

    const testDatabaseConnection = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_API_URL_HTTP}/api/test/database`);
            setResults(prev => ({
                ...prev,
                databaseConnection: {
                    status: 'success',
                    message: `Database connection successful. Response: ${JSON.stringify(response.data)}`
                }
            }));
        } catch (error) {
            setResults(prev => ({
                ...prev,
                databaseConnection: {
                    status: 'error',
                    message: `Database connection failed: ${error.message}`
                }
            }));
        }
    };

    const testSampleData = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_API_URL_HTTP}/api/test/sample-data`);
            setResults(prev => ({
                ...prev,
                sampleData: {
                    status: 'success',
                    message: `Sample data retrieved: ${JSON.stringify(response.data)}`
                }
            }));
        } catch (error) {
            setResults(prev => ({
                ...prev,
                sampleData: {
                    status: 'error',
                    message: `Failed to retrieve sample data: ${error.message}`
                }
            }));
        }
    };

    const runAllTests = async () => {
        await testApiConnection();
        await testDatabaseConnection();
        await testSampleData();
    };

    return (
        <Stack p="xl" gap="lg" align="flex-start">
            <Title order={1} size="h2">System Test Page</Title>
            <Title order={3} size="h5">Testing Deploy</Title>

            <Group>
                <Button onClick={runAllTests}>Run All Tests</Button>
                <Button color="green" onClick={testApiConnection}>Test API Connection</Button>
                <Button color="grape" onClick={testDatabaseConnection}>Test Database Connection</Button>
                <Button color="yellow" onClick={testSampleData}>Test Sample Data</Button>
            </Group>

            <Stack gap="md" w="100%">
                {Object.entries(results).map(([key, value]) => (
                    <Card key={key} withBorder radius="md" p="md">
                        <Text fw={700} tt="capitalize" mb="xs">{key.replace(/([A-Z])/g, ' $1').trim()}</Text>
                        <Box
                            p="xs"
                            style={{ borderRadius: 'var(--mantine-radius-sm)' }}
                            bg={
                                value.status === 'success' ? 'green.1' :
                                value.status === 'error' ? 'red.1' :
                                'gray.1'
                            }
                        >
                            <Text c="dark" fw={600}>Status: {value.status}</Text>
                            <Text c="dark" mt="xs">{value.message}</Text>
                        </Box>
                    </Card>
                ))}
            </Stack>
        </Stack>
    );
};

export default TestPage; 