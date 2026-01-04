import React from "react";
import Slide from "./Marquee/Slide";
import {NavLink} from "react-router"; // react-router-dom নিশ্চিত করুন
import LanguageToggle from "../LanguageToggle/LanguageToggle";
import {useLanguage} from "../Context/LanguageContext";

const Navbar = () => {
	const {translate} = useLanguage();

	const navLinks = (
		<>
			<li className="hover:text-green-600 transition-colors">
				<NavLink to="/report">
					{translate("Report Incident", "ঘটনা জানান")}
				</NavLink>
			</li>
			<li className="hover:text-green-600 transition-colors">
				<NavLink to="/awareness">
					{translate("Awareness & Training", "সচেতনতা ও প্রশিক্ষণ")}
				</NavLink>
			</li>
			<li className="hover:text-green-600 transition-colors">
				<NavLink to="/help">
					{translate("Help Desk", "সহায়তা কেন্দ্র")}
				</NavLink>
			</li>
			{/* Desktop Dropdown using standard DaisyUI structure */}
			<li className="dropdown dropdown-hover dropdown-bottom">
				<div
					tabIndex={0}
					role="button"
					className="flex items-center gap-1 hover:text-green-600 transition-colors"
				>
					{translate("Services", "সেবাসমূহ")}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="12"
						height="12"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path d="m6 9 6 6 6-6" />
					</svg>
				</div>
				<ul
					tabIndex={0}
					className="dropdown-content menu p-2 shadow-2xl bg-white border border-slate-100 rounded-lg w-52 z-[110]"
				>
					<li className="hover:bg-slate-50 rounded-md">
						<NavLink to="/investigation">
							{translate("Investigation Support", "তদন্ত সহায়তা")}
						</NavLink>
					</li>
					<li className="hover:bg-slate-50 rounded-md">
						<NavLink to="/education">
							{translate("Cyber Education", "সাইবার শিক্ষা")}
						</NavLink>
					</li>
					<li className="hover:bg-slate-50 rounded-md">
						<NavLink to="/threats">
							{translate("Threat Visualization", "হুমকি চিত্রায়ন")}
						</NavLink>
					</li>
				</ul>
			</li>
		</>
	);

	return (
		<header className="relative w-full overflow-x-clip border-b border-slate-100 shadow-sm sticky top-0 z-[100]">
			{/* Top Marquee Section - Explicit Overflow Hidden */}
			<div className="bg-slate-900 text-white w-full overflow-hidden">
				<Slide />
			</div>

			{/* Main Navbar */}
			<nav className="navbar bg-white/95 backdrop-blur-md px-4 lg:px-8 max-w-full">
				<div className="navbar-start">
					{/* Mobile Menu */}
					<div className="dropdown">
						<div
							tabIndex={0}
							role="button"
							className="btn btn-ghost lg:hidden p-1"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="h-6 w-6"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M4 6h16M4 12h8m-8 6h16"
								/>
							</svg>
						</div>
						<ul
							tabIndex={0}
							className="menu menu-sm dropdown-content mt-3 z-[100] p-4 shadow-2xl bg-white border border-slate-100 rounded-box w-64 gap-3 text-slate-700"
						>
							{navLinks}
						</ul>
					</div>

					{/* Logo */}
					<NavLink
						to="/"
						className="flex items-center gap-2 cursor-pointer group"
					>
						<div className="bg-green-600 text-white p-1.5 rounded-lg font-bold text-xs group-hover:bg-green-700 transition-colors">
							RCP
						</div>
						<span className="text-xl font-black tracking-tighter text-slate-800">
							RCPP
						</span>
					</NavLink>
				</div>

				{/* Desktop Menu */}
				<div className="navbar-center hidden lg:flex">
					<ul className="flex gap-10 menu-horizontal px-1 font-medium text-black items-center">
						{navLinks}
					</ul>
				</div>

				{/* Action Buttons */}
				<div className="navbar-end flex items-center gap-3 lg:gap-5">
					<div className="scale-90 lg:scale-100">
						<LanguageToggle />
					</div>
					<button className="btn btn-sm lg:btn-md bg-green-500 hover:bg-green-600 text-white border-none px-6 rounded-full transition-all shadow-md hover:shadow-lg">
						{translate("Login", "লগইন")}
					</button>
				</div>
			</nav>
		</header>
	);
};

export default Navbar;
