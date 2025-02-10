import type { FunctionalComponent } from "vue";
import { ProjectCategories } from "~/utils/constants";

export interface Project {
	id: string;
	name: string;
	description: string;
	category: typeof ProjectCategories[number];
	features: string[];
	technologies: string[];
	metrics: {
		value: string;
		label: string;
	}[];
	image: string;
	url: string;
}

export interface Service {
	id: string;
	title: string;
	description: string;
	icon: FunctionalComponent;
}

export interface Testimonial {
	id: number;
	name: string;
	company: string;
	content: string;
	rating: number;
	image: string;
}