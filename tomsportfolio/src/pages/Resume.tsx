import { useState } from 'react';
import { Anchor, Box, Button, Group, Stack, Text, Title } from '@mantine/core';
import { MainLayout } from '../components/Layout';

const RESUME_URL = '/Thomas Evanko Resume - Sanitized.pdf';

/*
  Chrome and Brave let the user choose "Download PDFs" over "Open PDFs"; with that set,
  an embedded PDF renders as a silent blank box. `navigator.pdfViewerEnabled` reports it —
  Chromium's <object> fallback children do NOT render in that case, so we have to branch
  ourselves. Browsers that don't implement the property are treated as capable, so this
  never hides a preview that would have worked.
*/
const canPreviewPdfInline = () =>
    typeof navigator === 'undefined' || navigator.pdfViewerEnabled !== false;

export default function Resume() {
    const [canPreview] = useState(canPreviewPdfInline);

    return (
        <MainLayout>
            <Stack gap="md">
                <Title order={1}>Tom&rsquo;s Resume</Title>

                <Text c="dimmed" maw={640} mx="auto">
                    Here&rsquo;s a quick look at my resume. You can preview it below or download a copy for later.
                </Text>

                <Group justify="center" gap="sm">
                    <Button component="a" href={RESUME_URL} download>
                        📄 Download Resume
                    </Button>
                    <Button
                        component="a"
                        href={RESUME_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="default"
                    >
                        Open in new tab
                    </Button>
                </Group>

                {/* Inline preview: desktop only, since mobile browsers can't render a PDF inline. */}
                <Box visibleFrom="sm" mt="md">
                    {canPreview ? (
                        <object
                            data={RESUME_URL}
                            type="application/pdf"
                            aria-label="Resume preview"
                            style={{
                                display: 'block',
                                width: '100%',
                                height: 'min(1000px, 80vh)',
                                border: '1px solid var(--mantine-color-default-border)',
                                borderRadius: '8px',
                            }}
                        />
                    ) : (
                        <Stack
                            align="center"
                            justify="center"
                            gap="xs"
                            p="xl"
                            mih={240}
                            style={{
                                border: '1px solid var(--mantine-color-default-border)',
                                borderRadius: '8px',
                            }}
                        >
                            <Text fw={600}>Your browser can&rsquo;t preview PDFs inline.</Text>
                            <Text size="sm" c="dimmed" maw={460} ta="center">
                                Use the buttons above to download the resume or open it in a new tab. To
                                see it here instead, turn on your browser&rsquo;s built-in PDF viewer
                                &mdash; in Chrome and Brave that&rsquo;s Settings &rarr; Site settings
                                &rarr; PDF documents &rarr; &ldquo;Open PDFs&rdquo;.
                            </Text>
                        </Stack>
                    )}
                </Box>

                <Text hiddenFrom="sm" size="sm" c="dimmed">
                    Previewing PDFs inline isn&rsquo;t supported on most mobile browsers —{' '}
                    <Anchor href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                        open the resume in a new tab
                    </Anchor>{' '}
                    instead.
                </Text>
            </Stack>
        </MainLayout>
    );
}
