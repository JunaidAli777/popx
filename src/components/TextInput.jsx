import React from 'react'
import TextField from '@mui/material/TextField';

const TextInput = (props) => {
    return (
        <TextField
            {...props}
            slotProps={{
                inputLabel: { shrink: true }
            }}
            sx={{
                marginBottom: 3.75,
                "& .MuiInputLabel-root": {
                    color: "#6C25FF",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                },
                "& .MuiInputLabel-asterisk": {
                    color: "red",
                },
                "& .MuiOutlinedInput-root": {
                    height: "2.5rem"
                }
            }}
        />
    )
}

export default TextInput
