import { useState, useEffect } from 'react';
import { Box, FormLabel, FormControlLabel, RadioGroup, Radio } from '@mui/material';
import TextInput from './TextInput';
import { useNavigate } from 'react-router-dom';

const CreateAccount = () => {
    const [fullName, setFullName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [isAgency, setIsAgency] = useState(null);

    const navigate = useNavigate()

    const [isDisabled, setIsDisabled] = useState(
        !fullName || !phoneNumber || !email || !password || !isAgency
    )

    useEffect(() => {
        setIsDisabled(!fullName || !phoneNumber || !email || !password || !isAgency)
    }, [fullName, phoneNumber, email, password, isAgency])

    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem("user", JSON.stringify({ name: fullName, email, password }))
        navigate('/accountsettings')
    }

    return (
        <div className='px-5 py-10 font-[Rubik] bg-[#F7F8F9] h-[50.75rem] w-[23.4375rem]'>
            <h1 className='text-[#1D2226] text-3xl font-semibold'>Create your <br />PopX account</h1>
            <Box
                className='mt-7'
                component="form"
                onSubmit={handleSubmit}
                noValidate
                autoComplete="off">
                <TextInput
                    id='Full Name'
                    label="Full Name"
                    type="text"
                    variant="outlined"
                    fullWidth
                    required
                    placeholder='Enter Full Name'
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                />
                <TextInput
                    id='Phone Number'
                    label="Phone Number"
                    type="number"
                    variant="outlined"
                    fullWidth
                    required
                    placeholder='Enter Phone Number'
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                />
                <TextInput
                    id='Email address'
                    label="Email address"
                    type="email"
                    variant="outlined"
                    fullWidth
                    required
                    placeholder='Enter Email Address'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <TextInput
                    id='Password'
                    label="Password"
                    type="password"
                    variant="outlined"
                    fullWidth
                    required
                    placeholder='Enter Password'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <TextInput
                    id='Company name'
                    label="Company name"
                    type="text"
                    variant="outlined"
                    fullWidth
                    placeholder='Enter Company name'
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                />

                <FormLabel
                    required
                    sx={{
                        "& .MuiFormLabel-asterisk": {
                            color: "red",
                        },
                        fontSize: 13,
                        fontWeight: 600,
                        fontFamily: 'Rubik',
                        color: '#4B5563'
                    }}
                >Are you an Agency?</FormLabel>
                <RadioGroup
                    value={isAgency}
                    onChange={(e) => setIsAgency(e.target.value)}
                    row>
                    <FormControlLabel
                        value="yes"
                        control={<Radio
                            sx={{
                                "&.Mui-checked": {
                                    color: "#6C25FF"
                                }
                            }} />}
                        label="Yes" />
                    <FormControlLabel
                        value="no"
                        control={<Radio
                            sx={{
                                "&.Mui-checked": {
                                    color: "#6C25FF"
                                }
                            }} />}
                        label="No" />
                </RadioGroup>

                <button
                    type='submit'
                    disabled={isDisabled}
                    className={`${isDisabled ? "bg-[#CBCBCB]" : "bg-[#6C25FF]"} py-3.5 rounded-md cursor-pointer w-full mt-44 text-white`}>
                    Create Account
                </button>
            </Box>
        </div>
    )
}

export default CreateAccount
