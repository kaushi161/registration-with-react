import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { validateURL } from '../../utils/helpers';
import { INDUSTRIES } from '../../utils/constants';
import './AuthForm.css';

export default function CompanyRegistration() {
    const [formData, setFormData] = useState({
        companyName: '',
        email: '',
        password: '',
        confirmPassword: '',
        website: '',
        industry: '',
        companySize: '',
        location: '',
        description: '',
        logo: '',
        contactPhone: '',
        contactPerson: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { sigupCompany } = useAuth();
    const navigate = useNavigate();

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    async function handleSubmit(e) {
        e.preventDefault();

        //validations
        if (formData.password !== formData.confirmPassword) {
            return setError('Password do not match');
        }

        if (formData.password.length < 6) {
            return setError('Password must be at least 6 characters');
        }

        if (formData.website && !validateURL(formData.website)) {
            return setError('Please enter a valid website URL');
        }

        if (formData.logo && !validateURL(formData.logo)) {
            return setError('Please enter a valid logo URL');
        }

        try {
            setError('');
            setLoading(true);

            const companyData = {
                companyName: formData.companyName,
                website: formData.website,
                industry: formData.industry,
                companySize: formData.companySize,
                location: formData.location,
                description: formData.description,
                logo: formData.logo,
                contactPhone: formData.contactPhone,
                contactPerson: formData.contactPerson
            }

            await sigupCompany(formData.email, formData.password, companyData);
            navigate('/dashboard');

        } catch (error) {
            console.error('Failed to create Company Account', error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card large">
                <h2>Register Your Company</h2>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="companyName">Company Name</label>
                        <input
                            type="text"
                            id="companyName"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            required
                            placeholder="Enter your company name"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="Enter your email"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            placeholder="Enter your password"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            placeholder="Confirm your password"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="website">Website</label>
                        <input
                            type="text"
                            id="website"
                            name="website"
                            value={formData.website}
                            onChange={handleChange}
                            placeholder="https://yourcompany.com"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="industry">Industry</label>
                        <select
                        name="industry"
                        id="industry"
                        value={formData.industry}
                        onChange={handleChange}
                        >
                            <option value="">Select Industry</option>
                            {INDUSTRIES.map((industry) => (
                                <option key={industry} value={industry}>{industry}</option>
                            ))} 
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="companySize">Company Size</label>
                        <select
                            id="companySize"
                            name="companySize"
                            value={formData.companySize}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Company Size</option>
                            <option value="1-10">10-50 employees</option>
                            <option value="51-100">51-100 employees</option>
                            <option value="101-500">101-500 employees</option>
                            <option value="501-1000">501-1000 employees</option>
                            <option value="1001-5000">1001-5000 employees</option>
                            <option value="5001-10000">5001-10000 employees</option>
                            <option value="10001+">10001+ employees</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="location"> Company Location</label>
                        <input
                            type="text"
                            id="location"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            required
                            placeholder="Enter company location"
                        />
                    </div>
                </form>
            </div>
        </div>
    )

}