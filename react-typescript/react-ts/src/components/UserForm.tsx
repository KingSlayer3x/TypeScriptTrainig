import React, { useState } from 'react';
type FormData = {
    name: string;
    email: string;
    age: number;
    gender: string;
    subscribe: boolean;
    country: string;
    bio: string;
}
const UserForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        age: 0,
        gender: '',
        subscribe: false,
        country: '',
        bio: ''
    });
    const handleChange = (
        e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const target = e.target;
        const { name, value, type} = target;
        const updatedValue = 
        type === 'checkbox'
            ? (target as HTMLInputElement).checked
            : name === 'age'
            ? Number(value)
            : value;
        setFormData((prev) => ({
            ...prev,
            [name]: updatedValue,
        }));
    };
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Form Submited:', formData)
        alert(`Thanks, ${formData.name}! We have received your info.`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>User Registraion Form</h2>
            <div>
                <label>Name:</label>
                <input
                    type='text'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label>Email:</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label>Age:</label>
                <input
                    type="number"
                    name='age'
                    value={formData.age}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label>Gender:</label>
                <select
                    name='gender'
                    value={formData.gender}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div>
                <label>Country:</label>
                <select
                    name='country'
                    value={formData.country}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Country</option>
                    <option value="syria">Syria</option>
                    <option value="USA">USA</option>
                    <option value="canada">Canada</option>
                </select>
            </div>
            <div>
                <label>
                    <input
                        type="checkbox"
                        name='subscribe'
                        checked= {formData.subscribe}
                        onChange={handleChange}
                    />
                    Subscribe to our Newsletter
                </label>
            </div>
            <div>
                <label>Bio:</label>
                <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows={4}
                    placeholder='Tell us about yourself...'
                ></textarea>
            </div>
            <button type='submit'>Submit</button>
        </form>
    );
};

export default UserForm;