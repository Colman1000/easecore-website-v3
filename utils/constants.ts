import type { Service } from "~/types";
import {
	LucideCloudCog,
	LucideCpu,
	LucideDock,
	LucideHeadset,
	LucideShapes,
	LucideSparkle,
	LucideTerminal
} from 'lucide-vue-next';


export const services: Service[] = [
	{
		id: 'software-dev',
		title: 'Software Development',
		description: 'Custom software solutions tailored to your business needs',
		icon: LucideTerminal,
	},
	{
		id: 'design',
		title: 'UI / UX Design',
		description: 'Design modern, beautiful and intuitive applications  ',
		icon: LucideShapes
	},
	{
		id: 'embedded-hardware',
		title: 'Embedded / Hardware Systems',
		description: 'Innovative hardware and embedded system design and development',
		icon: LucideCpu
	},
	{
		id: 'it-consulting',
		title: 'IT Consulting',
		description: 'Expert guidance to help you leverage technology for business growth',
		icon: LucideHeadset
	},
	{
		id: 'app-maintenance',
		title: 'Application Maintenance',
		description: 'Ongoing support and updates to keep your applications running smoothly',
		icon: LucideDock
	},
	{
		id: 'digital-branding',
		title: 'Digital Branding',
		description: 'Enhance your online presence with strategic digital branding solutions',
		icon: LucideSparkle
	},
	// {
	// 	id: 'cloud-solutions',
	// 	title: 'Cloud Solutions',
	// 	description: 'Scalable cloud solutions to optimize your business operations',
	// 	icon: LucideCloudCog
	// }
] as const;

export const ProjectCategories = [ 'Education', 'Healthcare', 'Government', 'E-Commerce'] as const ;