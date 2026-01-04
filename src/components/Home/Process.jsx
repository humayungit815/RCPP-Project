import React from "react";
import {
	ShieldCheck,
	Zap,
	Lock,
	BarChart3,
	Users,
	Clock,
	Headphones,
	Layers2,
} from "lucide-react";
import {useLanguage} from "../Context/LanguageContext";

const Process = () => {
	const {translate} = useLanguage();
	const stats = [
		{
			number: `${translate("50K+", "৫০ হাজার+")}`,
			label: `${translate("Incidents Reported", "রিপোর্ট করা ঘটনা")}`,
			sub: `${translate("This year alone", "শুধুমাত্র এই বছর")}`,
			icon: <BarChart3 className="w-6 h-6" />,
		},
		{
			number: `${translate("98%", "৯৮%")}`,
			label: `${translate("Resolution Rate", "সমাধানের হার")}`,
			sub: `${translate(
				"Average response time: 2 hours",
				"গড় প্রতিক্রিয়া সময়: ২ ঘণ্টা"
			)}`,
			icon: <ShieldCheck className="w-6 h-6" />,
		},
		{
			number: `${translate("1M+", "১০ লাখ+")}`,
			label: `${translate(
				"People Trained",
				"প্রশিক্ষণপ্রাপ্ত ব্যক্তির সংখ্যা"
			)}`,
			sub: `${translate(
				"Through our awareness programs",
				"আমাদের সচেতনতা কর্মসূচির মাধ্যমে"
			)}`,
			icon: <Users className="w-6 h-6" />,
		},
		{
			number: `${translate("24/7", "২৪/৭")}`,
			label: `${translate("Expert Support", "বিশেষজ্ঞ সহায়তা")}`,
			sub: `${translate("365 days a year", "বছরের ৩৬৫ দিন")}`,
			icon: <Headphones className="w-6 h-6" />,
		},
	];

	const steps = [
		{
			title: `${translate("Report", "রিপোর্ট করুন")}`,
			desc: `${translate(
				"Submit your incident through our secure system.",
				"আমাদের নিরাপদ সিস্টেমের মাধ্যমে আপনার ঘটনা জমা দিন।"
			)}`,
			icon: <ShieldCheck className="text-emerald-500" />,
		},
		{
			title: `${translate("Assess", "মূল্যায়ন")}`,
			desc: `${translate(
				"Experts analyze and prioritize for action.",
				"বিশেষজ্ঞদের মাধ্যমে আপনার ঘটনার বিশ্লেষণ ও গুরুত্ব নির্ধারণ।"
			)}`,
			icon: <Zap className="text-blue-500" />,
		},
		{
			title: `${translate("Respond", "প্রতিক্রিয়া")}`,
			desc: `${translate(
				"Coordinated response with legal and tech teams.",
				"আইন প্রয়োগকারী সংস্থা ও সাইবার নিরাপত্তা দলের সঙ্গে সমন্বিতভাবে ব্যবস্থা গ্রহণ।"
			)}`,
			icon: <Lock className="text-purple-500" />,
		},
		{
			title: `${translate("Prevent", "প্রতিরোধ")}`,
			desc: `${translate(
				"Receive guidance to stop future threats.",
				"ভবিষ্যতে এমন ঘটনা এড়াতে প্রয়োজনীয় দিকনির্দেশনা ও প্রশিক্ষণ প্রদান।"
			)}`,
			icon: <Clock className="text-amber-500" />,
		},
	];

	return (
		<div className="font-sans py-20 px-6 overflow-hidden">
			{/* --- Impact Stats Section --- */}
			<div className="max-w-7xl mx-auto mb-32">
				<div className="text-center mb-16 relative">
					<div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-10 blur-3xl w-64 h-64 bg-emerald-400 rounded-full" />
					<h2 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
						{translate("Our", "আমাদের")}{" "}
						<span className=" text-green-600 bg-clip-text bg-linear-to-r from-emerald-600 to-teal-500">
							{translate("Impact in", "কার্যক্রমের")}
						</span>{" "}
						{translate("Numbers", "পরিসংখ্যান")}
					</h2>
					<p className="mt-4 text-emerald-600 font-semibold tracking-wide uppercase text-sm">
						{translate(
							"Real results in the fight against cyberCrime",
							"সাইবার অপরাধ প্রতিরোধে কার্যকর ফলাফল"
						)}
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
					{stats.map((stat, i) => (
						<div
							key={i}
							className="group relative bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-emerald-200"
						>
							<div className="mb-6 inline-flex p-3 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
								{stat.icon}
							</div>
							<div className="text-4xl font-black text-slate-900 mb-2">
								{stat.number}
							</div>
							<div className="text-lg font-bold text-slate-800 mb-1">
								{stat.label}
							</div>
							<div className="text-slate-500 text-sm leading-relaxed">
								{stat.sub}
							</div>
						</div>
					))}
				</div>
			</div>

			{/* --- How It Works Section --- */}
			<div className="max-w-7xl mx-auto">
				<div className="flex flex-col lg:flex-row items-center gap-16">
					{/* Left: Interactive Visual */}
					<div className="w-full lg:w-1/2 relative group">
						<div className="absolute inset-0 bg-linear-to-r from-emerald-400 to-blue-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
						<div className="relative rounded-3xl overflow-hidden border border-white/40 shadow-2xl">
							<img
								src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000"
								alt="Cyber Dashboard"
								className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
							/>
							<div className="absolute inset-0 bg-slate-900/10 hover:bg-transparent transition-colors" />
						</div>
					</div>

					{/* Right: Steps */}
					<div className="w-full lg:w-1/2">
						<span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-6">
							<div className="flex items-center gap-2">
								<Layers2 /> {translate("How RCPP Works", "RCPP কীভাবে কাজ করে")}
							</div>
						</span>
						<h3 className="text-3xl font-bold text-slate-900 mb-6 leading-tight">
							{translate(
								"Streamlined process ensuring rapid response and",
								"দ্রুত প্রতিক্রিয়া ও কার্যকর সমাধান নিশ্চিত করতে"
							)}{" "}
							<span className="text-green-600">
								{translate("effective resolution", "সুসংগঠিত প্রক্রিয়া।")}
							</span>
						</h3>

						<div className="space-y-6">
							{steps.map((step, i) => (
								<div
									key={i}
									className="flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 bg-white shadow-md group"
								>
									<div className="mt-1 flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform">
										{step.icon}
									</div>
									<div>
										<h4 className="text-lg font-bold text-slate-900 leading-none mb-2">
											{step.title}
										</h4>
										<p className="text-slate-600 leading-relaxed">
											{step.desc}
										</p>
									</div>
								</div>
							))}
						</div>

						<div className="mt-10 p-6 rounded-2xl bg-emerald-600/5 border border-emerald-100 relative">
							<div className="absolute top-0 left-0 w-1 h-full bg-emerald-500 rounded-l-2xl" />
							<p className="text-slate-700 font-medium leading-relaxed italic">
								{translate(
									"“With a commitment to trust and personalized measures, we provide a seamless experience whether dealing with local or global threats.”",
									"“বিশ্বাস ও ব্যক্তিগতকৃত ব্যবস্থার প্রতি অঙ্গীকারের মাধ্যমে আমরা স্থানীয় বা বৈশ্বিক যেকোনো হুমকির ক্ষেত্রেই নিরবচ্ছিন্ন ও নির্ভরযোগ্য সেবা প্রদান করি।”"
								)}
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Process;
