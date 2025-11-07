export default function AboutMeSection() {
    const title = "About Me";
    const description =
        "I am a creative professional passionate about bringing ideas to life. With years of experience in digital media and design, I've worked on projects ranging from small startups to large enterprises.";
    const additionalText =
        "My journey has been filled with incredible adventures and learning experiences. I'm constantly exploring new techniques and technologies to push creative boundaries.";
    const imageUrl =
        "/vlogger-template-intro-img.png";

    const stats = [
        { number: "8,621,345", label: "Subscribers" },
        { number: "480", label: "Videos" },
        { number: "14%", label: "Engagement Rate" },
    ];

    const socialLinks = [
        { name: "Youtube", url: "#" },
        { name: "Instagram", url: "#" },
        { name: "Twitter", url: "#" },
        { name: "Facebook", url: "#" },
    ];

    const bgImage = '/vlogger-img-07.jpg';

    return (
        <div className="min-h-[150vh] bg-white z-20"
            style={{
                backgroundImage: `url(${bgImage})`,
            }}
        >
            {/* Main container */}
            <div className="flex flex-col lg:flex-row">

                {/* Left side - Image (Desktop) */}
                <div className="hidden lg:block w-full relative top-9 lg:w-1/2 h-96 lg:h-auto relative overflow-hidden">
                    <div className="absolute h-full lg:-right-230">
                        <img
                            src={imageUrl || "/placeholder.svg"}
                            alt="About section background"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Mobile Image Section */}
                <div className="block lg:hidden w-full h-64 relative flex  overflow-hidden">
                    <img
                        src={imageUrl || "/placeholder.svg"}
                        alt="About section background"
                        className="w-full h-full object-cover"
                    />

                    <div className="z-20 lg:hidden absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <h1 className="text-4xl lg:text-6xl font-bold text-black mb-8">{title}</h1>
                    </div>
                </div>

                {/* Right side - Content */}
                <div className="w-full lg:w-1/2 relative  lg:right-40 bg-transparent p-8 lg:p-12 flex flex-col lg:ml-auto">
                    {/* Header */}
                    <div className="hidden lg:block mb-8 lg:mb-12">
                        <h1 className="text-4xl lg:text-9xl font-bold text-black mb-8">{title}</h1>
                    </div>

                    {/* Description */}
                    <div className="flex-1 mb-8 w-full justify-between lg:mt-30">
                        <div className="flex">
                            <div>
                                <p className="text-base lg:text-lg leading-relaxed text-gray-800 mb-6">{description}</p>
                                {additionalText && <p className="text-base lg:text-lg leading-relaxed text-gray-800">{additionalText}</p>}

                            </div>
                            {/* Social Links */}
                            {/* <div className="mt-auto">
                                <p className="text-xs lg:text-sm font-semibold tracking-widest text-gray-600 uppercase mb-4">
                                    Follow My Journey
                                </p>
                                <nav className="space-y-2">
                                    {socialLinks?.map((link, index) => (
                                        <a
                                            key={index}
                                            href={link.url}
                                            className="block text-xl lg:text-2xl font-bold text-black hover:text-gray-600 transition-colors duration-200"
                                        >
                                            {link.name}
                                        </a>
                                    ))}
                                </nav>
                            </div> */}
                        </div>
                    </div>

                    {/* Stats Section */}
                    {stats && stats.length > 0 && (
                        <div className="mb-8 lg:mb-12">
                            <div className="border-t-3 border-b-3  py-6 lg:py-8">
                                <div className="grid grid-cols-3 gap-4 lg:gap-8">
                                    {stats.map((stat, index) => (
                                        <div key={index} className="text-center lg:text-left">
                                            <p className="text-2xl lg:text-5xl font-bold text-black mb-2">{stat.number}</p>
                                            <p className="text-xs lg:text-sm font-semibold tracking-wider text-gray-700 uppercase">
                                                {stat.label}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="mt-auto">
                        <p className="text-xs lg:text-sm font-semibold tracking-widest text-gray-600 uppercase mb-4">
                            Follow My Journey
                        </p>
                        <nav className="space-y-2">
                            {socialLinks?.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.url}
                                    className="block text-xl lg:text-2xl font-bold text-black hover:text-gray-600 transition-colors duration-200"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    )
}