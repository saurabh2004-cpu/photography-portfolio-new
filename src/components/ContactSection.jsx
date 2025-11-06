import { useState } from 'react';

export default function ContactSection() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = () => {
        console.log('Form submitted:', formData);
        alert('Message sent successfully!');
        setFormData({
            fullName: '',
            email: '',
            subject: '',
            message: ''
        });
    };

    return (
        <div className="w-full bg-gray-100 min-h-screen px-4 sm:px-6 lg:px-30 lg:pb-24">
            <div className="container mx-auto px-4 py-12 md:py-20 lg:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 xl:gap-20 border-t border-b lg:border-y">
                    {/* Left Column - Contact Info */}
                    <div className="space-y-6 lg:space-y-8 lg:pr-8 flex flex-col justify-center lg:border-r border-gray-300 text-[#4A4A4A] py-8 lg:py-0">
                        <div className="space-y-4 lg:space-y-6">
                            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-5xl font-bold text-[#4A4A4A] leading-tight">
                                I love to collaborate and make awesome content. Let's talk!
                            </h1>
                            
                            <div className="w-12 lg:w-16 h-1 bg-gray-800"></div>
                        </div>

                        <div className="space-y-2 lg:space-y-3 pt-2 lg:pt-4">
                            <h3 className="text-xs md:text-sm font-bold tracking-widest text-gray-700 uppercase">
                                Get in Touch
                            </h3>

                            <div className="space-y-1">
                                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-gray-800">
                                    123 Fifth Ave, New York, NY 12004.
                                </p>
                                
                                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-gray-800">
                                    +1 123 456 78 90
                                </p>
                            </div>
                        </div>

                        <div className="text-[#4A4A4A]">
                            <a 
                                href="mailto:mail@example.com"
                                className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-gray-800 underline hover:text-gray-600 transition-colors duration-300 inline-block"
                            >
                                mail@example.com
                            </a>
                        </div>
                    </div>

                    {/* Right Column - Contact Form */}
                    <div className="py-6 lg:py-6 rounded-sm">
                        <h3 className="text-xs md:text-sm font-bold tracking-widest text-gray-700 uppercase mb-6 lg:mb-8">
                            Send Me a Message
                        </h3>

                        <div className="space-y-5 lg:space-y-6">
                            <div>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    placeholder="Full name"
                                    className="w-full px-4 py-3 md:py-4 border border-gray-300 rounded-sm focus:outline-none focus:border-gray-500 transition-colors duration-300 text-gray-800 placeholder-gray-400 text-sm md:text-base"
                                />
                            </div>

                            <div>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Email address"
                                    className="w-full px-4 py-3 md:py-4 border border-gray-300 rounded-sm focus:outline-none focus:border-gray-500 transition-colors duration-300 text-gray-800 placeholder-gray-400 text-sm md:text-base"
                                />
                            </div>

                            <div>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Subject"
                                    className="w-full px-4 py-3 md:py-4 border border-gray-300 rounded-sm focus:outline-none focus:border-gray-500 transition-colors duration-300 text-gray-800 placeholder-gray-400 text-sm md:text-base"
                                />
                            </div>

                            <div>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Your message"
                                    rows="6"
                                    className="w-full px-4 py-3 md:py-4 border border-gray-300 rounded-sm focus:outline-none focus:border-gray-500 transition-colors duration-300 text-gray-800 placeholder-gray-400 resize-none text-sm md:text-base"
                                ></textarea>
                            </div>

                            <div className="pt-2">
                                <button
                                    onClick={handleSubmit}
                                    className="w-full sm:w-auto px-8 py-3 md:px-10 md:py-3 border-2 border-gray-800 text-gray-800 font-semibold rounded-full hover:bg-gray-800 hover:text-white transition-all duration-300 text-sm md:text-base cursor-pointer"
                                >
                                    Send Message
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}