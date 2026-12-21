import React, { useState } from "react";
import {
    TextField,
    Checkbox,
    FormControlLabel,
    Button,
    Box,
    Typography,
} from "@mui/material";

// define TypeScript type for the form data
type FormData = {
    name: string;
    email: string;
    age: number;
    subscribe: boolean;
};

const MuiForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        age: 0,
        subscribe: false,
    });
    
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | {name?: string; value: unknown}>
    ) => {
        const { name, value } = e.target as HTMLInputElement;
        setFormData((prev) => ({
            ...prev,
            [name]: name === 'age' ? Number(value) : value,
        }));
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: checked,
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Submitted data:', formData);
        alert(`Thank you, ${formData.name}!`);
    };
    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                maxWidth: 500,
                mx: 'auto',
                mt: 4,
                p: 3,
                border: '1px solid #ccc',
                borderRadius: 2,
                backgroundColor: '#fafafa'
            }}
            >
                <Typography variant="h5" gutterBottom>
                    Material UI Form (with TypeScript)
                </Typography>
                <TextField
                    fullWidth
                    label="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    margin="normal"
                    required
                />
                <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    margin="normal"
                    required
                />
                <TextField
                    fullWidth
                    label="Age"
                    name="age"
                    type="number"
                    value={formData.age}
                    onChange={handleChange}
                    margin="normal"
                    required
                />
                <FormControlLabel
                    control={
                        <Checkbox
                        name="subscribe"
                        checked={formData.subscribe}
                        onChange={handleCheckboxChange}
                        />
                    }
                    label="Subscribe to Newsletter"
                />
                <Box
                    sx={{mt: 2}}>
                    <Button type="submit" variant="contained" color="primary" fullWidth>
                        Submit
                    </Button>
                </Box>
        </Box>
    );
};

export default MuiForm