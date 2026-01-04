import React from "react";
import {
	Facebook,
	Twitter,
	Linkedin,
	Youtube,
	Mail,
	Phone,
	MapPin,
} from "lucide-react";

const Footer = () => {
	const currentYear = new Date().getFullYear();
	

	return (
		<footer className="bg-green-600 text-white pt-16 pb-8 px-6">
			<div className="max-w-7xl mx-auto">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
					{/* Brand Column */}
					<div className="space-y-6">
						<h2 className="text-3xl font-black tracking-tight">RCPP</h2>
						<p className="text-emerald-50/90 leading-relaxed max-w-sm">
							Rapid Cyber Prevention Program — Promoting safe internet use and
							preventing cybercrime through real-time response and awareness.
						</p>
						<div className="flex gap-5">
							<a href="#" className="hover:text-emerald-200 transition-colors">
								<Facebook size={20} />
							</a>
							<a href="#" className="hover:text-emerald-200 transition-colors">
								<Twitter size={20} />
							</a>
							<a href="#" className="hover:text-emerald-200 transition-colors">
								<Linkedin size={20} />
							</a>
							<a href="#" className="hover:text-emerald-200 transition-colors">
								<Youtube size={20} />
							</a>
						</div>
					</div>

					{/* Quick Links Column */}
					<div className="space-y-6">
						<h3 className="text-xl font-bold">Quick Links</h3>
						<ul className="space-y-4">
							<li>
								<a
									href="#"
									className="text-emerald-50/90 hover:text-white hover:underline transition-all"
								>
									Report Incident
								</a>
							</li>
							<li>
								<a
									href="#"
									className="text-emerald-50/90 hover:text-white hover:underline transition-all"
								>
									Awareness & Training
								</a>
							</li>
							<li>
								<a
									href="#"
									className="text-emerald-50/90 hover:text-white hover:underline transition-all"
								>
									Help Desk
								</a>
							</li>
							<li>
								<a
									href="#"
									className="text-emerald-50/90 hover:text-white hover:underline transition-all"
								>
									Login
								</a>
							</li>
						</ul>
					</div>

					{/* Contact Us Column */}
					<div className="space-y-6">
						<h3 className="text-xl font-bold">Contact Us</h3>
						<ul className="space-y-5">
							<li className="flex items-center gap-4 text-emerald-50/90">
								<div className="p-2 bg-white/10 rounded-lg">
									<Mail size={18} />
								</div>
								<span>support@rcpp.gov.bd</span>
							</li>
							<li className="flex items-center gap-4 text-emerald-50/90">
								<div className="p-2 bg-white/10 rounded-lg">
									<Phone size={18} />
								</div>
								<span>+880 9612 345 678</span>
							</li>
							<li className="flex items-center gap-4 text-emerald-50/90">
								<div className="p-2 bg-white/10 rounded-lg">
									<MapPin size={18} />
								</div>
								<span>123 Cyber Street, Dhaka, Bangladesh</span>
							</li>
						</ul>
					</div>
				</div>

				{/* Bottom Bar */}
				<div className="border-t border-white/10 pt-8 text-center text-sm text-emerald-100/60 font-medium">
					<p>
						© {currentYear} Rapid Cyber Prevention Program (RCPP). All rights
						reserved.
					</p>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
