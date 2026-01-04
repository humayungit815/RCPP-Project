import React from "react";
import Marquee from "react-fast-marquee";
import {useLanguage} from "../../Context/LanguageContext";

const Slide = () => {
	const {translate} = useLanguage();
	return (
		<div className="bg-slate-900 text-white text-[14px] py-1 w-full overflow-hidden border-none">
			<Marquee
				pauseOnHover={true}
				speed={45}
				gradient={false}
		
				style={{width: "100%", overflow: "hidden"}}
			>
				
				<div className="flex items-center gap-5">
					<span className="whitespace-nowrap">
						{translate(
							"🛡️ Report cybercrime instantly |",
							"🛡️ সাইবার অপরাধ রিপোর্ট করুন এক মুহূর্তেই |"
						)}
					</span>
					<span className="whitespace-nowrap">
						{translate(
							"📚 Learn online safety |",
							"📚 নিরাপদ অনলাইন ব্যবহার শিখুন |"
						)}
					</span>
					<span className="whitespace-nowrap">
						{translate(
							"📞 Chat with our AI help desk |",
							"📞 আমাদের AI হেল্প ডেস্কের সাথে চ্যাট করুন |"
						)}
					</span>
					<span className="whitespace-nowrap">
						{translate(
							"🤖 Contact: 📧 support@rcpp.gov.bd",
							"🤖 যোগাযোগ: 📧 support@rcpp.gov.bd"
						)}
					</span>
				</div>
			</Marquee>
		</div>
	);
};

export default Slide;
