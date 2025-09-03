import { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import TextInput from './TextInput';
import { useNavigate } from 'react-router-dom';

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isDisabled, setIsDisabled] = useState(!email || !password);
    const navigate = useNavigate()

    useEffect(() => {
        setIsDisabled(!email || !password)
    }, [email, password])

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/accountsettings', { state: { email, password } })
    }

    return (
        <div className='px-5 py-10 font-[Rubik] bg-[#F7F8F9] h-[50.75rem] w-[23.4375rem]'>
            <h1 className='text-[#1D2226] text-3xl font-semibold'>
                Signin to your <br />PopX account
            </h1>
            <p className='opacity-60 mt-3.5 font-light'>
                Lorem ipsum dolor sit amet,<br /> consectetur adipiscing elit,
            </p>
            <Box
                className='mt-7'
                component="form"
                onSubmit={handleSubmit}
                noValidate
                autoComplete="off">

                <TextInput
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    id='Email address'
                    label="Email address"
                    type="email"
                    variant="outlined"
                    fullWidth
                    placeholder='Enter Email Address'
                />
                <TextInput
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    id='Password'
                    label="Password"
                    type="password"
                    variant="outlined"
                    fullWidth
                    placeholder='Enter Password'
                />
                <button
                    type='submit'
                    disabled={isDisabled}
                    className={`${isDisabled ? 'bg-[#CBCBCB]' : 'bg-[#6C25FF]'} py-3.5 rounded-md cursor-pointer w-full text-white`}>
                    Login
                </button>
            </Box>
        </div>
    )
}

export default Login
