import React from "react";
import {Calendar, User, MessageSquare, Heart, ArrowRight} from "lucide-react";
import {useLanguage} from "../Context/LanguageContext";

const Blogs = () => {
	const {translate} = useLanguage();

	const secondaryPosts = [
		{
			date: translate("January 15, 2024", "১৫ জানুয়ারি, ২০২৪"),
			title: translate(
				"Rising Cybersecurity Threats in 2024",
				"২০২৪ সালে ক্রমবর্ধমান সাইবার নিরাপত্তা ঝুঁকি"
			),
			desc: translate(
				"As we enter 2024, new forms of cyberattacks are emerging with increased sophistication.",
				"২০২৪ সালে প্রবেশের সাথে সাথে নতুন ধরনের সাইবার আক্রমণগুলো আরও জটিল হয়ে উঠছে।"
			),
			image:
				"https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=300",
		},
		{
			date: translate("January 10, 2024", "১০ জানুয়ারি, ২০২৪"),
			title: translate(
				"How to Protect Your Business from Ransomware",
				"কীভাবে আপনার ব্যবসাকে র‍্যানসমওয়্যার থেকে রক্ষা করবেন"
			),
			desc: translate(
				"Ransomware continues to rise as a major threat. Explore effective prevention strategies.",
				"র‍্যানসমওয়্যার একটি প্রধান হুমকি হিসেবে বাড়ছে। কার্যকর প্রতিরোধ কৌশলগুলো জানুন।"
			),
			image:
				"https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=300",
		},
		{
			date: translate("January 5, 2024", "৫ জানুয়ারি, ২০২৪"),
			title: translate(
				"The Role of AI in Cybercrime Prevention",
				"সাইবার অপরাধ প্রতিরোধে এআই (AI)-এর ভূমিকা"
			),
			desc: translate(
				"AI and machine learning are changing the landscape. Discover how these technologies help.",
				"এআই এবং মেশিন লার্নিং সাইবার দুনিয়ার প্রেক্ষাপট বদলে দিচ্ছে। এই প্রযুক্তিগুলো কীভাবে সাহায্য করে তা জানুন।"
			),
			image:
				"https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=300",
		},
	];

	return (
		<section className="py-24 px-6">
			<div className="max-w-7xl mx-auto">
				{/* Header Area */}
				<div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
					<div>
						<span className="inline-block px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-md mb-4">
							{translate("Blogs", "ব্লগসমূহ")}
						</span>
						<h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
							{translate(
								"The Latest in Cybersecurity:",
								"সাইবার নিরাপত্তার সর্বশেষ তথ্য:"
							)}{" "}
							<br />
							<span className="text-green-600">
								{translate("Trends & Insights", "প্রবণতা ও অন্তর্দৃষ্টি")}
							</span>
						</h2>
					</div>
					<button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-green-200 group">
						{translate("Learn More", "আরও জানুন")}
						<ArrowRight
							size={18}
							className="group-hover:translate-x-1 transition-transform"
						/>
					</button>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
					{/* Featured Post (Left) */}
					<div className="lg:col-span-7 group cursor-pointer">
						<div className="relative overflow-hidden rounded-[2.5rem] mb-6 aspect-video shadow-xl border border-slate-100">
							<img
								src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=300"
								alt="Featured Post"
								className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
						</div>

						<div className="flex items-center gap-6 text-slate-400 text-sm font-medium mb-4 px-2">
							<div className="flex items-center gap-2">
								<Heart size={16} className="text-red-500" /> 102
							</div>
							<div className="flex items-center gap-2">
								<MessageSquare size={16} className="text-green-500" /> 45
							</div>
						</div>

						<h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 group-hover:text-green-600 transition-colors">
							{translate(
								"Understanding Cybersecurity in 2024: Key Trends to Watch",
								"২০২৪ সালের সাইবার নিরাপত্তা বুঝতে: প্রধান প্রবণতাগুলো"
							)}
						</h3>
						<p className="text-slate-500 text-lg leading-relaxed mb-6">
							{translate(
								"As cyber threats continue to evolve, understanding the latest trends in cybersecurity is essential. This article explores what businesses and individuals need to watch out for in 2024.",
								"সাইবার হুমকি ক্রমাগত বিকশিত হওয়ার সাথে সাথে সাইবার নিরাপত্তার লেটেস্ট ট্রেন্ডগুলো বোঝা জরুরি। এই নিবন্ধটি ২০২৪ সালে ব্যবসা এবং ব্যক্তিদের কী কী বিষয়ে সতর্ক থাকতে হবে তা তুলে ধরে।"
							)}
						</p>

						<div className="flex items-center justify-between border-t border-slate-100 pt-6">
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">
									SL
								</div>
								<span className="font-bold text-slate-700">
									{translate("By Sarah Lee", "লিখেছেন সারাহ লি")}
								</span>
							</div>
							<button className="text-green-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
								{translate("Read More", "আরও পড়ুন")} <ArrowRight size={16} />
							</button>
						</div>
					</div>

					{/* Secondary Posts List (Right) */}
					<div className="lg:col-span-5 space-y-8 h-[750px] overflow-y-auto pr-4 custom-scrollbar">
						{secondaryPosts.map((post, idx) => (
							<div
								key={idx}
								className="flex gap-6 group cursor-pointer p-4 rounded-3xl bg-white shadow-md transition-colors"
							>
								<div className="w-32 h-24 flex-shrink-0 rounded-2xl overflow-hidden shadow-md">
									<img
										src={post.image}
										alt={post.title}
										className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
									/>
								</div>
								<div className="flex flex-col justify-center">
									<span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
										{post.date}
									</span>
									<h4 className="font-bold text-slate-900 leading-snug mb-2 group-hover:text-green-600 transition-colors line-clamp-2">
										{post.title}
									</h4>
									<button className="text-green-600 text-sm font-bold flex items-center gap-1">
										{translate("Learn more", "আরও জানুন")}{" "}
										<ArrowRight size={14} />
									</button>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>

			<style jsx="true">{`
				.custom-scrollbar::-webkit-scrollbar {
					width: 5px;
				}
				.custom-scrollbar::-webkit-scrollbar-track {
					background: #f8fafc;
				}
				.custom-scrollbar::-webkit-scrollbar-thumb {
					background: #22c55e;
					border-radius: 10px;
				}
			`}</style>
		</section>
	);
};

export default Blogs;
