// ===== SITE CONSTANTS =====
export const SITE = {
	title: "1Benecare",
	tagline: "Something meaningful is on the way",
	description: "1Benecare - Something meaningful is on the way. We're working behind the scenes to bring you a new resource.",
	url: "https://1benecare.com",
	author: "1Benecare",
	locale: "en",
};

// ===== BUSINESS INFO =====
export const BUSINESS = {
	name: SITE.title,
	email: "",
	phoneForTel: "",
	phoneFormatted: "",
	logo: "/assets/favicons/favicon.svg",
	address: {
		lineOne: "",
		lineTwo: "",
		city: "",
		state: "",
		zip: "",
		mapLink: "",
	},
	socials: {},
};

// ===== SEO DEFAULTS =====
export const SEO = {
	title: SITE.title,
	description: SITE.description,
};

// ===== OPEN GRAPH DEFAULTS =====
export const OG = {
	locale: "en_US",
	image: "/assets/social.png", // Default fallback social image located in public/
};
