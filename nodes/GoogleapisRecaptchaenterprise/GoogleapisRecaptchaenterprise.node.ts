import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { projectsDescription } from './resources/projects';

export class GoogleapisRecaptchaenterprise implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Recaptchaenterprise',
		name: 'N8nDevGoogleapisRecaptchaenterprise',
		icon: { light: 'file:./googleapis-recaptchaenterprise.svg', dark: 'file:./googleapis-recaptchaenterprise.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Protect website from fraud, spam, abuse without friction.',
		defaults: { name: 'Googleapis Recaptchaenterprise' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisRecaptchaenterpriseApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Projects",
					"value": "Projects",
					"description": ""
				}
			],
			"default": ""
		},
		...projectsDescription
		],
	};
}
