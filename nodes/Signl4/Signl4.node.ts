import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { alertsDescription } from './resources/alerts';
import { categoriesDescription } from './resources/categories';
import { dutiesDescription } from './resources/duties';
import { eventsDescription } from './resources/events';
import { prepaidDescription } from './resources/prepaid';
import { scriptsDescription } from './resources/scripts';
import { subscriptionsDescription } from './resources/subscriptions';
import { teamsDescription } from './resources/teams';
import { teamsMembershipsDescription } from './resources/teams-memberships';
import { usersDescription } from './resources/users';
import { webhooksDescription } from './resources/webhooks';

export class Signl4 implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Signl4',
		name: 'N8nDevSignl4',
		icon: { light: 'file:./signl4.svg', dark: 'file:./signl4.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Use our API for systems integration or to build your own use cases. Sample scenarios include but are not limited to:2-way integration: Triggering of Signls and updates in the third p..',
		defaults: { name: 'Signl4' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevSignl4Api',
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
					"name": "Alerts",
					"value": "Alerts",
					"description": "Provide access to all informations about signls and the ability to interact with them."
				},
				{
					"name": "Categories",
					"value": "Categories",
					"description": "Provides access to services and system categories in a SIGNL4 team."
				},
				{
					"name": "Duties",
					"value": "Duties",
					"description": "Provide access to duty information and the ability to create, delete and update them."
				},
				{
					"name": "Events",
					"value": "Events",
					"description": "Provide access to all informations about events and their parameters."
				},
				{
					"name": "Prepaid",
					"value": "Prepaid",
					"description": "Provides access to the prepaid balance and transactions"
				},
				{
					"name": "Scripts",
					"value": "Scripts",
					"description": "Provides access to apps that are available in SIGNL4 and e.g. allows adding an app to a SIGNL4 team."
				},
				{
					"name": "Subscriptions",
					"value": "Subscriptions",
					"description": "Provides management capabilities for a SIGNL4 subscription."
				},
				{
					"name": "Teams",
					"value": "Teams",
					"description": "Provides misc. operations, e.g. for managing settings or preferences, of a team in a SIGNL4 subscription."
				},
				{
					"name": "Teams Memberships",
					"value": "Teams Memberships",
					"description": ""
				},
				{
					"name": "Users",
					"value": "Users",
					"description": "Provides management for team members in a SIGNL4 team."
				},
				{
					"name": "Webhooks",
					"value": "Webhooks",
					"description": "Provides management for outbound notifications (e.g. a Signl was confirmed) via webhooks."
				}
			],
			"default": ""
		},
		...alertsDescription,
		...categoriesDescription,
		...dutiesDescription,
		...eventsDescription,
		...prepaidDescription,
		...scriptsDescription,
		...subscriptionsDescription,
		...teamsDescription,
		...teamsMembershipsDescription,
		...usersDescription,
		...webhooksDescription
		],
	};
}
