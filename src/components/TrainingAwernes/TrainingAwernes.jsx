import React from "react";
import {
	BookOpen,
	CheckCircle2,
	Trophy,
	BarChart3,
	PlayCircle,
	GraduationCap,
} from "lucide-react";
import {useLanguage} from "../Context/LanguageContext";

const TrainingAwernes = () => {
	const {translate} = useLanguage();
	const courses = [
		{
			name: translate("Password Security", "পাসওয়ার্ড নিরাপত্তা"),
			rate: 94, // numeric
		},
		{
			name: translate("Phishing Awareness", "ফিশিং সম্পর্কে সচেতনতা"),
			rate: 87,
		},
		{
			name: translate("Social Media Safety", "সোশ্যাল মিডিয়ায় নিরাপত্তা"),
			rate: 91,
		},
	];

	const features = [
		`${translate("Interactive video courses", "ইন্টারেক্টিভ ভিডিও কোর্স")}`,
		`${translate("Quiz-based certifications", "কুইজ ভিত্তিক সার্টিফিকেশন")}`,
		`${translate("Progress tracking", "অগ্রগতি পর্যবেক্ষণ")}`,
		`${translate(
			"Regular updates on new threats",
			"নতুন হুমকি সম্পর্কে নিয়মিত আপডেট"
		)}`,
	];

	return (
		<section className="py-24 relative overflow-hidden">
			{/* Subtle Background Glows */}
			<div className="absolute top-0 right-0 w-96 h-96 bg-purple-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60" />
			<div className="absolute bottom-0 left-0 w-96 h-96 bg-green-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-60" />

			<div className="max-w-7xl mx-auto px-6 relative z-10">
				<div className="flex flex-col lg:flex-row items-center gap-16">
					{/* Left Side: Popular Courses Dashboard */}
					<div className="w-full lg:w-1/2 group">
						<div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 relative overflow-hidden transition-all duration-500 hover:shadow-[0_20px_60px_rgba(34,197,94,0.1)]">
							<div className="flex justify-between items-end mb-10">
								<div>
									<h3 className="text-xl font-bold text-slate-900 mb-1">
										{translate("Popular Courses", "জনপ্রিয় কোর্সসমূহ")}
									</h3>
									<div className="h-1 w-12 bg-green-500 rounded-full" />
								</div>
								<span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
									{translate("Completion Rate", "সম্পূর্ণতার হার")}
								</span>
							</div>

							<div className="space-y-8">
								{courses.map((course, idx) => (
									<div key={idx} className="space-y-3">
										<div className="flex justify-between items-center">
											<span className="font-semibold text-slate-700">
												{course.name}
											</span>
											<span className="text-sm font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-md">
												{translate(
													`${course.rate}%`,
													`${course.rate.toLocaleString("bn-BD")}%`
												)}
											</span>
										</div>
										{/* Progress Bar Container */}
										<div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
											<div
												className="h-full bg-green-500 rounded-full transition-all duration-1000 ease-out group-hover:bg-green-400"
												style={{width: `${course.rate}%`}}
											/>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>

					{/* Right Side: Content & Features */}
					<div className="w-full lg:w-1/2 space-y-8">
						<div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl  bg-green-50 border border-purple-100">
							<div className="p-1.5 bg-green-50  rounded-lg  shadow-sm">
								<BookOpen size={20} />
							</div>
							<span className="text-sm font-bold uppercase tracking-wider  text-green-600">
								{translate("Education Hub", "শিক্ষা বিষয়ক কেন্দ্র")}
							</span>
						</div>

						<div className="space-y-6">
							<h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-[1.1] tracking-tight">
								{translate("Training & ", "প্রশিক্ষণ ও ")}
								<span className="text-green-600">
									{translate("Awareness", "সচেতনতা")}
								</span>
							</h2>
							<p className="text-slate-500 text-lg leading-relaxed max-w-lg">
								{translate(
									"Comprehensive educational resources to build cyber resilience and prevent future incidents.",
									"সাইবার স্থিতিশীলতা গড়ে তুলতে এবং ঘটনার পুনরাবৃত্তি রোধে পূর্ণাঙ্গ শিক্ষা সামগ্রী।"
								)}
							</p>
						</div>

						<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
							{features.map((feature, i) => (
								<div
									key={i}
									className="flex items-center gap-3 p-4  rounded-2xl border border-purple-200 bg-white shadow-md transition-all duration-300 group"
								>
									<div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
										<CheckCircle2 size={18} />
									</div>
									<span className="font-semibold text-slate-700">
										{feature}
									</span>
								</div>
							))}
						</div>

						<button className="group mt-4 flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg hover:shadow-slate-200">
							{translate("Explore All Courses", "সমস্ত কোর্স দেখুন")}
							<PlayCircle
								className="group-hover:translate-x-1 transition-transform"
								size={20}
							/>
						</button>
					</div>
				</div>
			</div>
		</section>
	);
};

export default TrainingAwernes;
