import type { INodeProperties } from 'n8n-workflow';

export const categoriesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					]
				}
			},
			"options": [
				{
					"name": "GET Categories Images",
					"value": "GET Categories Images",
					"action": "Gets the names of all alert category images.\r\nYou can get the image by going to account.signl4.com/images/alerts/categoryImageName.svg",
					"description": "Gets the names of all alert category images.\r\nYou can get the image by going to account.signl4.com/images/alerts/categoryImageName.svg",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/categories/images"
						}
					}
				},
				{
					"name": "GET Categories",
					"value": "GET Categories",
					"action": "Get all categories",
					"description": "Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/categories/{{$parameter[\"teamId\"]}}"
						}
					}
				},
				{
					"name": "POST Categories",
					"value": "POST Categories",
					"action": "Create a new category",
					"description": "Sample Request:\r\n            \r\n    POST /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7\r\n    {\r\n        \"name\": \"Water\",\r\n        \"imageName\": \"water.svg\",\r\n        \"color\": \"#0000cc\",\r\n        \"keywordMatching\": \"Any\",\r\n        \"keywords\": [\r\n            {\r\n                \"value\": \"H2O\"\r\n            },\r\n            {\r\n                \"value\": \"Water\"\r\n            }\r\n        ]\r\n    }",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/categories/{{$parameter[\"teamId\"]}}"
						}
					}
				},
				{
					"name": "GET Categories Metrics",
					"value": "GET Categories Metrics",
					"action": "Get metrics for all categories",
					"description": "Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/metrics",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/categories/{{$parameter[\"teamId\"]}}/metrics"
						}
					}
				},
				{
					"name": "DELETE Categories",
					"value": "DELETE Categories",
					"action": "Delete an existing category",
					"description": "Sample Request:\r\n            \r\n    DELETE /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/categories/{{$parameter[\"teamId\"]}}/{{$parameter[\"categoryId\"]}}"
						}
					}
				},
				{
					"name": "PUT Categories",
					"value": "PUT Categories",
					"action": "Update an existing category",
					"description": "Sample Request:\r\n            \r\n    PUT /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e\r\n    {\r\n        \"name\": \"Water-Updated\",\r\n        \"imageName\": \"water.svg\",\r\n        \"color\": \"#0000cc\",\r\n        \"keywordMatching\": \"All\",\r\n        \"keywords\": [\r\n            {\r\n                \"value\": \"H2O\"\r\n            },\r\n            {\r\n                \"value\": \"Water\"\r\n            },\r\n            {\r\n                \"value\": \"Wet\"\r\n            }\r\n        ]\r\n    }",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/categories/{{$parameter[\"teamId\"]}}/{{$parameter[\"categoryId\"]}}"
						}
					}
				},
				{
					"name": "GET Categories Subscriptions",
					"value": "GET Categories Subscriptions",
					"action": "Get category subscriptions",
					"description": "Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/subscriptions\r\n    {\r\n    }",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/categories/{{$parameter[\"teamId\"]}}/{{$parameter[\"categoryId\"]}}/subscriptions"
						}
					}
				},
				{
					"name": "POST Categories Subscriptions",
					"value": "POST Categories Subscriptions",
					"action": "Set category subscriptions",
					"description": "Sample Request:\r\n            \r\n    POST /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/subscriptions\r\n    {\r\n    }",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/categories/{{$parameter[\"teamId\"]}}/{{$parameter[\"categoryId\"]}}/subscriptions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /categories/images",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories Images"
					]
				}
			}
		},
		{
			"displayName": "GET /categories/{teamId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the categories belong to",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories"
					]
				}
			}
		},
		{
			"displayName": "POST /categories/{teamId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the category belongs to",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories"
					]
				}
			}
		},
		{
			"displayName": "Augmentations",
			"name": "augmentations",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "augmentations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories"
					]
				}
			}
		},
		{
			"displayName": "Color",
			"name": "color",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "color",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories"
					]
				}
			}
		},
		{
			"displayName": "Image Name",
			"name": "imageName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "imageName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories"
					]
				}
			}
		},
		{
			"displayName": "Is Default",
			"name": "isDefault",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "isDefault",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories"
					]
				}
			}
		},
		{
			"displayName": "Keyword Matching",
			"name": "keywordMatching",
			"type": "options",
			"default": 0,
			"options": [
				{
					"name": "0",
					"value": 0
				},
				{
					"name": "1",
					"value": 1
				}
			],
			"routing": {
				"send": {
					"property": "keywordMatching",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories"
					]
				}
			}
		},
		{
			"displayName": "Keywords",
			"name": "keywords",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "keywords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories"
					]
				}
			}
		},
		{
			"displayName": "Last Match",
			"name": "lastMatch",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "lastMatch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories"
					]
				}
			}
		},
		{
			"displayName": "Options",
			"name": "options",
			"type": "options",
			"default": 0,
			"options": [
				{
					"name": "0",
					"value": 0
				},
				{
					"name": "1",
					"value": 1
				},
				{
					"name": "2",
					"value": 2
				},
				{
					"name": "4",
					"value": 4
				},
				{
					"name": "8",
					"value": 8
				}
			],
			"routing": {
				"send": {
					"property": "options",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "order",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories"
					]
				}
			}
		},
		{
			"displayName": "GET /categories/{teamId}/metrics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories Metrics"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the categories belongs to",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories Metrics"
					]
				}
			}
		},
		{
			"displayName": "DELETE /categories/{teamId}/{categoryId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"DELETE Categories"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the category belongs to",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"DELETE Categories"
					]
				}
			}
		},
		{
			"displayName": "Category ID",
			"name": "categoryId",
			"required": true,
			"description": "ID of the category to delete",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"DELETE Categories"
					]
				}
			}
		},
		{
			"displayName": "PUT /categories/{teamId}/{categoryId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the category belongs to",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "Category ID",
			"name": "categoryId",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "Augmentations",
			"name": "augmentations",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "augmentations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "Color",
			"name": "color",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "color",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "Image Name",
			"name": "imageName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "imageName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "Is Default",
			"name": "isDefault",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "isDefault",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "Keyword Matching",
			"name": "keywordMatching",
			"type": "options",
			"default": 0,
			"options": [
				{
					"name": "0",
					"value": 0
				},
				{
					"name": "1",
					"value": 1
				}
			],
			"routing": {
				"send": {
					"property": "keywordMatching",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "Keywords",
			"name": "keywords",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "keywords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "Last Match",
			"name": "lastMatch",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "lastMatch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "Options",
			"name": "options",
			"type": "options",
			"default": 0,
			"options": [
				{
					"name": "0",
					"value": 0
				},
				{
					"name": "1",
					"value": 1
				},
				{
					"name": "2",
					"value": 2
				},
				{
					"name": "4",
					"value": 4
				},
				{
					"name": "8",
					"value": 8
				}
			],
			"routing": {
				"send": {
					"property": "options",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "order",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "GET /categories/{teamId}/{categoryId}/subscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the category belongs to",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Category ID",
			"name": "categoryId",
			"required": true,
			"description": "Category to get subscriptions for",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "POST /categories/{teamId}/{categoryId}/subscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the category belongs to",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Category ID",
			"name": "categoryId",
			"required": true,
			"description": "Category to be updated",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{}",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories Subscriptions"
					]
				}
			}
		},
];
