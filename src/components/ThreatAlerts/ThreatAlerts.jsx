import React from "react";
import {AlertTriangle} from "lucide-react";
import {useLanguage} from "../Context/LanguageContext";

const ThreatAlerts = () => {
	const {translate} = useLanguage();
	return (
		<div className="bg-[#D32F2F] text-white py-4 px-6 shadow-lg">
			<div className="max-w-7xl mx-auto h-20 flex flex-col md:flex-row items-center justify-between gap-4">
				<div className="flex items-center gap-4">
					<div className="bg-white/20 p-2 rounded-lg animate-pulse">
						<AlertTriangle className="text-white" size={24} />
					</div>
					<div>
						<h3 className="font-bold text-lg leading-none">
							{translate("Current Threat Alert", "বর্তমান হুমকি সতর্কতা")}
						</h3>
						<p className="text-white/90 text-sm mt-1">
							{translate(
								"New phishing campaign targeting banking customers detected. Stay vigilant.",
								"ব্যাংকিং গ্রাহকদের লক্ষ্য করে নতুন ফিশিং আক্রমণ শনাক্ত হয়েছে। সতর্ক থাকুন।"
							)}
						</p>
					</div>
				</div>

				<div className="flex items-center gap-3 w-full md:w-auto">
					<button className="flex-1 md:flex-none border border-white/40 hover:bg-white/10 px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
						{translate("View Details", "বিস্তারিত দেখুন")}
					</button>
					<button className="flex-1 md:flex-none bg-white text-[#D32F2F] hover:bg-slate-100 px-4 py-2 rounded-lg text-sm font-bold transition-transform active:scale-95">
						{translate("Report Similar", "রিপোর্ট করুন")}
					</button>
				</div>
			</div>
		</div>
	);
};

export default ThreatAlerts;
