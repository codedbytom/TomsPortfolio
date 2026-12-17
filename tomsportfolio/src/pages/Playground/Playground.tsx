import React, {useState} from 'react';
import { Button, Group, Stack, Text, TextInput, Title } from '@mantine/core';

const Playground: React.FC = () => {
    const [value, setValue] = useState<string>("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value);
    };

    const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        //console.log(value);
        alert(("This is a test"));
    };

    const secondButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        alert("This is a second button");
    };
    const thirdButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        alert("This is a third button");
    };
    return (
        <Stack p="lg" gap="md" align="flex-start">
          <Title order={1} size="h3">🧪 TypeScript Playground</Title>
          <TextInput value={value} onChange={handleChange} />
          <Text c="dimmed">Typed value: {value}</Text>
          <Group>
            <Button type="submit" onClick={handleSubmit}>
                Submit
            </Button>
            <Button onClick={secondButtonClick}>
              Second Button
            </Button>
            <Button onClick={thirdButtonClick}>
              Third Button
            </Button>
          </Group>
        </Stack>
      );
    };
    export default Playground;