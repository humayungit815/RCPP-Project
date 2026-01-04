import React from "react";
import {
	ShieldCheck,
	AlertCircle,
	Activity,
	Lock,
	ArrowUpRight,
	CheckCircle2,
} from "lucide-react";
import {useLanguage} from "../Context/LanguageContext";

const CyberProtection = () => {
	const {translate} = useLanguage();
	const features = [
		`${translate(
			"Anonymous reporting options",
			"পরিচয়-গোপন প্রতিবেদন প্রদানের ব্যবস্থা"
		)}`,
		`${translate(
			"Real-time case tracking",
			"রিয়েল-টাইম কেস ট্র্যাকিং ব্যবস্থা"
		)}`,
		`${translate(
			"Digital evidence management",
			"ডিজিটাল প্রমাণ সংরক্ষণ ও পরিচালনা ব্যবস্থা"
		)}`,
		`${translate(
			"Law enforcement coordination",
			"আইন-শৃঙ্খলা রক্ষাকারী সংস্থার সঙ্গে সমন্বিত ব্যবস্থা"
		)}`,
	];

	return (
		<section className="py-24 overflow-hidden">
			<div className="max-w-7xl mx-auto px-6">
				{/* Header Section */}
				<div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
					<div className="max-w-2xl">
						<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-bold uppercase tracking-wider mb-4 border border-green-100">
							<ShieldCheck size={14} />
							{translate(
								"Comprehensive Security",
								"সম্পূর্ণ নিরাপত্তা ব্যবস্থা"
							)}
						</div>
						<h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-[1.1] tracking-tight">
							{translate("Comprehensive Cyber", "সম্পূর্ণ সাইবার নিরাপত্তা ও")}{" "}
							<br />
							<span className="text-green-600">
								{translate("Protection Services", "সুরক্ষা সেবাসমূহ")}
							</span>
						</h2>
					</div>
					<p className="text-slate-500 text-lg max-w-sm leading-relaxed">
						{translate(
							"Everything you need to stay safe in the digital world with real-time tracking and expert coordination.",
							"ডিজিটাল দুনিয়ায় আপনার নিরাপত্তার জন্য প্রয়োজনীয় সবকিছু—তাৎক্ষণিক নজরদারি ও বিশেষজ্ঞদের সমন্বিত ব্যবস্থাপনায়।"
						)}
					</p>
				</div>

				{/* Grid Layout */}
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
					{/* Main Content Card (Left) */}
					<div className="lg:col-span-7 bg-slate-50 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden group border shadow-md border-green-200 transition-all duration-500">
						<div className="relative z-10">
							<div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8 group-hover:scale-110 transition-transform duration-500">
								<AlertCircle className="text-red-500" size={28} />
							</div>
							<h3 className="text-2xl font-bold text-slate-900 mb-4">
								{translate(
									"Incident Reporting & Response",
									"ঘটনা প্রতিবেদন ও তাৎক্ষণিক প্রতিক্রিয়া"
								)}
							</h3>
							<p className="text-slate-600 mb-8 max-w-md">
								{translate(
									"Fast, secure, and anonymous reporting system designed for rapid recovery.",
									"তাৎক্ষণিক প্রতিক্রিয়া ও দ্রুত পুনরুদ্ধারের লক্ষ্যে নির্মিত নিরাপদ ও পরিচয়-গোপন রিপোর্টিং সিস্টেম।"
								)}
							</p>

							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								{features.map((item, i) => (
									<div
										key={i}
										className="flex items-center gap-3 p-4 bg-white/60 backdrop-blur-md rounded-2xl border border-white shadow-sm"
									>
										<CheckCircle2
											className="text-green-500 flex-shrink-0"
											size={18}
										/>
										<span className="text-sm font-semibold text-slate-700">
											{item}
										</span>
									</div>
								))}
							</div>
						</div>
						{/* Background Decor */}
						<div className="absolute top-0 right-0 w-64 h-64 bg-green-400/5 shadow-lg rounded-full blur-3xl -mr-20 -mt-20" />
					</div>

					{/* Status Dashboard Card (Right) */}
					<div className="lg:col-span-5 flex flex-col gap-6">
						<div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden h-full flex flex-col justify-between group">
							<div className="flex justify-between items-start">
								<div>
									<div className="text-green-400 font-mono text-sm mb-2 flex items-center gap-2">
										<Activity size={14} className="animate-pulse" />
										{translate(
											"LIVE STATUS DASHBOARD",
											"তাৎক্ষণিক অবস্থা পর্যবেক্ষণ ড্যাশবোর্ড"
										)}
									</div>
									<h3 className="text-2xl font-bold">
										{translate(
											"Real-Time Tracking",
											"রিয়েল-টাইম ট্র্যাকিং সুবিধা"
										)}
									</h3>
								</div>
								<div className="bg-white/10 p-2 rounded-xl hover:bg-white/20 transition-colors cursor-pointer">
									<ArrowUpRight size={20} />
								</div>
							</div>

							<div className="space-y-3 mt-12">
								<StatusRow
									label={translate(
										"High Priority Cases",
										"উচ্চ অগ্রাধিকারের মামলা"
									)}
									color="bg-red-500"
									value="08"
								/>
								<StatusRow
									label={translate("Under Investigation", "তদন্তাধীন")}
									color="bg-amber-500"
									value="14"
								/>
								<StatusRow
									label={translate(
										"Resolved This Week",
										"এই সপ্তাহে সমাধানকৃত মামলা"
									)}
									color="bg-green-500"
									value="124"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

// Helper Sub-component
const StatusRow = ({label, color, value}) => (
	<div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
		<div className="flex items-center gap-3">
			<div className={`w-2 h-2 rounded-full ${color}`} />
			<span className="text-sm font-medium text-slate-300">{label}</span>
		</div>
		<span className="font-mono font-bold text-white">{value}</span>
	</div>
);

export default CyberProtection;
