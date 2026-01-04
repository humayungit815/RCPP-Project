import React from "react";
import {
	ShieldCheck,
	ChevronDown,
	Zap,
	Globe,
	Headphones,
	AlertCircle,
	Lock,
	GraduationCap,
	Layout,
} from "lucide-react";
import {useLanguage} from "../Context/LanguageContext";

const About = () => {
	const {translate} = useLanguage();
	const capabilities = [
		{
			label: `${translate(
				"Real-time incident tracking",
				"তাৎক্ষণিক ঘটনা পর্যবেক্ষণ"
			)}`,
			icon: <Zap size={18} />,
		},
		{
			label: `${translate(
				"Global threat intelligence",
				"গ্লোবাল হুমকি তথ্য ও বিশ্লেষণ"
			)}`,
			icon: <Globe size={18} />,
		},
		{
			label: `${translate(
				"Rapid response protocols",
				"দ্রুত প্রতিক্রিয়ার প্রোটোকল"
			)}`,
			icon: <ShieldCheck size={18} />,
		},
		{
			label: `${translate("24/7 expert support", "২৪/৭ বিশেষজ্ঞ সহায়তা")}`,
			icon: <Headphones size={18} />,
		},
	];

	const knowledgeItems = [
		{
			title: `${translate(
				"How to report cyber crimes",
				"সাইবার অপরাধ কিভাবে রিপোর্ট করবেন"
			)}`,
			content: `${translate(
				"Learn how to securely report cyber crimes through our advanced RCPP platform with real-time tracking and anonymous options.",
				"আমাদের উন্নত RCPP প্ল্যাটফর্মের মাধ্যমে সাইবার অপরাধ নিরাপদে রিপোর্ট করা শিখুন, যা রিয়েল-টাইম ট্র্যাকিং এবং গোপন/অ্যানোনিমাস বিকল্প প্রদান করে।"
			)}`,

			icon: <AlertCircle className="text-red-500" />,
			bg: "bg-red-50",
		},
		{
			title: `${translate("Cyber crime awareness", "সাইবার অপরাধ সচেতনতা")}`,
			content: `${translate(
				"Discover comprehensive resources, latest threat intelligence, and prevention measures to stay protected online.",
				"সম্পূর্ণ রিসোর্স, সর্বশেষ হুমকি তথ্য, এবং প্রতিরোধমূলক পদক্ষেপ আবিষ্কার করুন যাতে অনলাইনে সুরক্ষিত থাকা যায়।"
			)}`,
			icon: <ShieldCheck className="text-emerald-500" />,
			bg: "bg-emerald-50",
		},
		{
			title: `${translate(
				"Law enforcement tools",
				"আইন প্রয়োগের সরঞ্জামসমূহ"
			)}`,
			content: `${translate(
				"Access specialized investigation tools, case management systems, and digital evidence handling resources.",
				"বিশেষায়িত তদন্ত সরঞ্জাম, মামলা ব্যবস্থাপনা সিস্টেম, এবং ডিজিটাল প্রমাণ হ্যান্ডলিং রিসোর্সগুলোতে প্রবেশাধিকার পান।"
			)}`,
			icon: <Lock className="text-purple-500" />,
			bg: "bg-purple-50",
		},
		{
			title: `${translate(
				"Training modules for internet safety",
				"ইন্টারনেট নিরাপত্তা প্রশিক্ষণ মডিউলসমূহ"
			)}`,
			content: `${translate(
				"Explore interactive courses, certification programs, and hands-on training materials for all skill levels.",
				"ইন্টারঅ্যাকটিভ কোর্স, সার্টিফিকেশন প্রোগ্রাম, এবং সকল দক্ষতা স্তরের জন্য হ্যান্ডস-অন প্রশিক্ষণ সামগ্রী আবিষ্কার করুন।"
			)}`,
			icon: <GraduationCap className="text-amber-500" />,
			bg: "bg-amber-50",
		},
		{
			title: `${translate(
				"Dynamic threat visualization dashboard",
				"ডাইনামিক হুমকি চিত্রায়ন ড্যাশবোর্ড"
			)}`,
			content: `${translate(
				"Monitor cyber threats in real-time with AI-powered analytics, geographic mapping, and predictive insights.",
				"AI চালিত বিশ্লেষণ, ভৌগোলিক মানচিত্র, এবং পূর্বাভাসমূলক তথ্যের মাধ্যমে রিয়েল-টাইমে সাইবার হুমকি পর্যবেক্ষণ করুন।"
			)}`,
			icon: <Layout className="text-blue-500" />,
			bg: "bg-blue-50",
		},
	];

	return (
		<section className=" py-20 px-6 h-[850px]">
			<div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 h-full">
				{/* Left Container: Scrollable Content */}
				<div className="w-full lg:w-2/3 overflow-y-auto pr-6 custom-scrollbar space-y-10">
					{/* Main Info Card */}
					<div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100">
						<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold uppercase tracking-widest mb-6 border border-emerald-100">
							<ShieldCheck size={14} />{" "}
							{translate("About RCPP", "RCPP সংক্রান্ত তথ্য")}
						</div>

						<h2 className="text-4xl font-black text-slate-900 mb-6 leading-tight">
							{translate("Rapid Cyber", "দ্রুত সাইবার")}{" "}
							<span className="text-green-600">
								{translate("Prevention Program", "প্রতিরোধ কর্মসূচি")}
							</span>
						</h2>

						<p className="text-slate-500 text-lg leading-relaxed mb-10">
							{translate(
								"The Rapid Cyber Prevention Program (RCPP) is a comprehensive initiative designed to",
								"RCPP একটি পূর্ণাঙ্গ উদ্যোগ, যা"
							)}{" "}
							<strong className="text-slate-800">
								{translate(
									"tackle cyber crimes and enhance online safety",
									"উন্নত প্রযুক্তি, বিশেষজ্ঞ পরামর্শ এবং সম্প্রদায়ের সমন্বয়ের মাধ্যমে সাইবার অপরাধ প্রতিরোধ"
								)}
							</strong>{" "}
							{translate(
								"through cutting-edge technology, expert guidance, and community collaboration.",
								"ও অনলাইন নিরাপত্তা উন্নয়নে কাজ করে।"
							)}
						</p>

						{/* Capabilities Box */}
						<div className="bg-[#f0fdf4]/50 border border-emerald-100 rounded-[2rem] p-8">
							<h3 className="flex items-center gap-2 font-bold text-slate-800 mb-8">
								<div className="w-2 h-2 rounded-full bg-emerald-500" />
								{translate("Key Capabilities", "মূল কার্যক্ষমতা")}
							</h3>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								{capabilities.map((cap, i) => (
									<div key={i} className="flex items-center gap-4 group">
										<div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-500 shadow-sm border border-emerald-50 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
											{cap.icon}
										</div>
										<span className="font-semibold text-slate-700">
											{cap.label}
										</span>
									</div>
								))}
							</div>
						</div>
					</div>

					{/* CTA Card */}
					<div className="bg-green-600 rounded-[2.5rem] p-10 text-center text-white relative overflow-hidden group shadow-xl shadow-emerald-200">
						<div className="relative z-10">
							<div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
								<ShieldCheck size={32} />
							</div>
							<h3 className="text-3xl font-bold mb-3">
								{translate(
									"Ready to Get Started?",
									"আপনি কি শুরু করতে প্রস্তুত?"
								)}
							</h3>
							<p className="text-emerald-100 mb-8 max-w-sm mx-auto">
								{translate(
									"Join thousands of users protecting themselves and their digital assets today.",
									"নিজেকে এবং আপনার ডিজিটাল সম্পদকে সুরক্ষিত রাখার জন্য আজই আমাদের সঙ্গে যুক্ত হোন।"
								)}
							</p>
							<button className="bg-white text-emerald-600 px-10 py-4 rounded-2xl font-black text-lg hover:scale-105 active:scale-95 transition-all shadow-lg">
								{translate("Explore Platform", "প্ল্যাটফর্মটি ঘুরে দেখুন")}
							</button>
						</div>
						{/* Visual Flare */}
						<div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
					</div>
				</div>

				{/* Right Container: Sidebar Items */}
				<div className="w-full lg:w-1/3 flex flex-col">
					<div className="flex items-center gap-3 mb-8">
						<div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
							<Layout size={20} />
						</div>
						<h3 className="text-2xl font-black text-slate-900 tracking-tight">
							{translate("What You Need to Know", "আপনাকে যা জানা উচিত")}
						</h3>
					</div>

					<div className="space-y-4">
						{knowledgeItems.map((item, idx) => (
							<div
								key={idx}
								className="collapse collapse-arrow border border-slate-100 bg-white rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-200 transition-all"
							>
								{/* Toggle input for collapse */}
								<input type="checkbox" className="peer" />

								{/* Question row */}
								<div className="collapse-title flex items-center justify-between p-5 cursor-pointer">
									<div className="flex items-center gap-4">
										<div
											className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
										>
											{item.icon}
										</div>
										<span className="font-bold text-slate-700 text-[15px] leading-tight max-w-[180px]">
											{item.title}
										</span>
									</div>
								</div>

								{/* Answer / content */}
								<div className="collapse-content px-4 text-slate-600 max-h-36 overflow-y-auto">
									{item.content}
								</div>
							</div>
						))}
					</div>
				</div>
			</div>

			<style jsx>{`
				.custom-scrollbar::-webkit-scrollbar {
					width: 8px;
				}
				.custom-scrollbar::-webkit-scrollbar-track {
					background: transparent;
				}
				.custom-scrollbar::-webkit-scrollbar-thumb {
					background: #cbd5e1;
					border-radius: 20px;
					border: 2px solid #f8fafc;
				}
				.custom-scrollbar::-webkit-scrollbar-thumb:hover {
					background: #94a3b8;
				}
			`}</style>
		</section>
	);
};

export default About;
