import React from "react";
// 1. Corrected import source
import {
	AlertTriangle,
	BookOpen,
	HeartHandshake,
	MapPin,
	MessageCircle,
	MessageCircleWarning,
	Shield,
} from "lucide-react";
import Process from "./Process";
import ThreatAlerts from "../ThreatAlerts/ThreatAlerts";
import CyberProtection from "../CyberProtection/CyberProtection";
import TrainingAwernes from "../TrainingAwernes/TrainingAwernes";
import About from "../About/About";
import Blogs from "../Blogs/Blogs";
import {useLanguage} from "../Context/LanguageContext";

const Home = () => {
	const {translate} = useLanguage();
	const cards = [
		{
			title: `${translate("Report Incidents", "ঘটনা রিপোর্ট করুন")}`,
			description: `${translate(
				"Submit reports on hacking, online harassment, and other cyber incidents quickly and securely.",
				"হ্যাকিং, অনলাইন হয়রানি এবং অন্যান্য সাইবার ঘটনার প্রতিবেদন দ্রুত ও নিরাপদভাবে জমা দিন।"
			)}`,
			icon: <AlertTriangle className="text-emerald-600" size={24} />,
			iconBg: "bg-emerald-50",
			borderColor: "border-l-emerald-500",
		},
		{
			title: `${translate("Cyber Help Desk", "সাইবার হেল্প ডেস্ক")}`,
			description: `${translate(
				"Get assistance and advice from our 24/7 cyber help desk with live chat and AI support.",
				"আমাদের ২৪/৭ সাইবার হেল্প ডেস্ক থেকে লাইভ চ্যাট এবং AI সহায়তার মাধ্যমে পরামর্শ ও সহায়তা নিন।"
			)}`,
			icon: <MessageCircle className="text-amber-500" size={24} />,
			iconBg: "bg-amber-50",
			borderColor: "border-l-amber-500",
		},
		{
			title: `${translate("Training & Resources", "প্রশিক্ষণ ও উপকরণ")}`,
			description: `${translate(
				"Access courses, videos, and materials on cyber safety and best practices with certification.",
				"সাইবার নিরাপত্তা সম্পর্কিত কোর্স, ভিডিও এবং উপকরণে অ্যাক্সেস, সার্টিফিকেটসহ।"
			)}`,
			icon: <BookOpen className="text-purple-500" size={24} />,
			iconBg: "bg-purple-50",
			borderColor: "border-l-purple-500",
		},
		{
			title: `${translate("Threat Intelligence", "হুমকি বিশ্লেষণ")}`,
			description: `${translate(
				"Stay informed about emerging cyber threats with our AI-powered monitoring and alerts system.",
				"AI-চালিত মনিটরিং ও সতর্কতার মাধ্যমে নতুন সাইবার হুমকি সম্পর্কে সচেতন থাকুন।"
			)}`,
			icon: <MapPin className="text-rose-500" size={24} />,
			iconBg: "bg-rose-50",
			borderColor: "border-l-rose-500",
		},
	];

	return (
		<div className="min-h-screen">
			{/* Hero Section */}
			<div
				className="relative bg-cover bg-center h-[600px] flex items-center px-10"
				style={{
					backgroundImage:
						"linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.4)), url('/bg-image.jpg')",
				}}
			>
				<div className="max-w-4xl">
					<div className="bg-green-300 inline-block px-4 py-1 rounded-lg text-green-900 font-medium text-sm mb-4">
						<div className="flex items-center gap-1">
							<span>
								<Shield className="text-blue-500 w-[17px]" />
							</span>{" "}
							<span>
								{translate(
									"Rapid Cyber Prevention Program",
									"দ্রুত সাইবার প্রতিরোধ কর্মসূচি"
								)}
							</span>
						</div>
					</div>
					<h1 className="text-5xl text-gray-100 font-bold leading-tight mb-6">
						{translate(
							"Protecting You in the",
							"ডিজিটাল বিশ্বে আপনার সুরক্ষা,"
						)}{" "}
						<br />
						<span className="text-green-400">
							{translate("Digital World", "আমাদের অঙ্গীকার")}
						</span>
					</h1>
					<p className="max-w-xl text-white font-medium text-lg mb-8">
						{translate(
							"Promoting safe internet use and preventing cybercrime through real-time response, expert assistance, and comprehensive awareness programs. Your digital safety is our priority.",
							"নিরাপদ ইন্টারনেট ব্যবহার নিশ্চিত করা এবং সাইবার অপরাধ প্রতিরোধের জন্য রিয়েল-টাইম প্রতিক্রিয়া..."
						)}
					</p>
					<div className="flex gap-5">
						<button className="bg-green-500 hover:bg-green-600 px-6 py-2 font-medium text-white rounded-lg transition flex items-center gap-1">
							<MessageCircleWarning className="w-[17px]" />{" "}
							{translate("Report Incident", "ঘটনা জানান")}
						</button>
						<button className="border border-white/50 hover:bg-white/10 px-6 py-2 font-medium text-white rounded-lg transition flex items-center gap-1">
							<HeartHandshake className="w-[17px]" />{" "}
							{translate("Get Help Now", "এখনই সহায়তা নিন")}
						</button>
					</div>
				</div>
			</div>

			{/* Cards Section - Moved OUTSIDE the hero div for better layout */}
			<div className="py-16 px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
				<div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
					{cards.map((card, index) => (
						<div
							key={index}
							className={`bg-white p-8 rounded-2xl shadow-xl border-l-4 ${card.borderColor} transition-all hover:-translate-y-1`}
						>
							<div className="flex items-center gap-4 mb-4">
								<div className={`${card.iconBg} p-3 rounded-xl`}>
									{card.icon}
								</div>
								<h3 className="text-xl font-bold text-slate-800">
									{card.title}
								</h3>
							</div>
							<p className="text-slate-600 leading-relaxed text-lg">
								{card.description}
							</p>
						</div>
					))}
				</div>
			</div>
			<Process></Process>
			<div>
				<ThreatAlerts></ThreatAlerts>
			</div>
			<div>
				<CyberProtection></CyberProtection>
			</div>
			<div>
				<TrainingAwernes></TrainingAwernes>
			</div>
			<div>
				<About></About>
			</div>
			<div>
				<Blogs></Blogs>
			</div>
		</div>
	);
};

export default Home;
