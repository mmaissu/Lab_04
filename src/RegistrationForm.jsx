import React, {useState} from 'react';

const RegistrationForm = () => {
    const[name, setName] = useState('');
    const[email, setEmail] = useState('');
    const[age, setAge] = useState('')

    const [errors, setErrors] = useState({name: '', email: '', age: '' });
    const[success, setSuccess] = useState(false);

    const validateName = (val) => (!val ? 'Name is required' : val.length < 2 ? 'Min 2 chars' : '');
    const validateEmail = (val) => (!val ? 'Email is required' : !/[\s@]+@[\s@]+\.[\s@]+/.test(val) ? 'Invalid format': '');
    const validateAge = (val) => (!val ? 'Age is required' : Number(val) < 18 ? 'Must be 18+' : '');

    const handleSubmit = (e) => {
        e.preventDefault();

        const nErr = validateName(name);
        const eErr = validateEmail(email);
        const aErr = validateAge(age);

        if (nErr || eErr || aErr) {
            setErrors({name: nErr, email: eErr, age: aErr});
            setSuccess(false);
            return;
        }

        setSuccess(true);
        setName(''); setEmail(''); setAge('');
        setErrors({name: '', email: '', age: '' });
    };

    return (
        <div style={{ border: '1px solid #CCC', padding: '20px', borderRadius: '8px'}}>
            <h2>Registration</h2>
            {success && <p style={{color: 'green' }}>Registration successful!</p>}

            <form onSubmit={handleSubmit}>
                <div>
                    <input
                    type='text'
                    placeholder='Name'
                    value={name}
                    onChange={(e) => {
                        setName(e.target.value);
                        setErrors(prev => ({ ...prev, name: validateName(e.target.value) }));
                    }}
                    ></input>
                    {errors.name && <p style ={{ color: 'red'}}>{errors.name}</p>}
                </div>
                <div>
                    <input
                    type='emaill'
                    placeholder='Email'
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors(prev => ({ ...prev, email: validateEmail(e.target.value) }));
                    }}
                    ></input>
                    {errors.email && <p style={{color: 'red' }}>{errors.email}</p>}
                </div>

                <div>
                    <input
                    type='number'
                    placeholder='Age'
                    value={age}
                    onChange={(e) => {
                        setAge(e.target.value);
                        setErrors(prev => ({ ...prev, age: validateAge(e.target.value) }));
                    }}
                    ></input>
                    {errors.age && <p style={{ color: 'red' }}>{errors.age}</p>}
                </div>
                <button type='submit'>Submit</button>
            </form>
        </div>
    );
};
export default RegistrationForm;

