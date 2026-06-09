import type { INodeProperties } from 'n8n-workflow';

export const usersDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					]
				}
			},
			"options": [
				{
					"name": "GET Users",
					"value": "GET Users",
					"action": "Get all Users",
					"description": "Returns a list of user objects with details such as their email address and duty information. Only users who\r\nare part of your team will be returned.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users"
						}
					}
				},
				{
					"name": "PUT Users Change Password",
					"value": "PUT Users Change Password",
					"action": "Updates the password of a user",
					"description": "Updates the password of a user",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/users/{{$parameter[\"userId\"]}}/changePassword"
						}
					}
				},
				{
					"name": "POST Users Check Permissions",
					"value": "POST Users Check Permissions",
					"action": "Checks if a user has the provided permission.",
					"description": "Checks if a user has the provided permission.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"userId\"]}}/checkPermissions"
						}
					}
				},
				{
					"name": "GET Users Duty Status",
					"value": "GET Users Duty Status",
					"action": "Get duty status by user Id",
					"description": "Returns a object with duty information.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"userId\"]}}/dutyStatus"
						}
					}
				},
				{
					"name": "GET Users Image",
					"value": "GET Users Image",
					"action": "GET Users Image",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"userId\"]}}/image"
						}
					}
				},
				{
					"name": "POST Users Image",
					"value": "POST Users Image",
					"action": "Uploaded a profile image for a specified user.",
					"description": "Uploaded a profile image for a specified user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"userId\"]}}/image"
						}
					}
				},
				{
					"name": "PUT Users Profile",
					"value": "PUT Users Profile",
					"action": "Updates user profile of an user",
					"description": "Updates user profile of an user",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/users/{{$parameter[\"userId\"]}}/profile"
						}
					}
				},
				{
					"name": "POST Users Punch In",
					"value": "POST Users Punch In",
					"action": "Punch User in",
					"description": "The specified user will be punched in to duty.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"userId\"]}}/punchIn"
						}
					}
				},
				{
					"name": "POST Users Punch In As Manager",
					"value": "POST Users Punch In As Manager",
					"action": "Punch User in as Manager",
					"description": "The specified user will be punched in to duty as a manager.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"userId\"]}}/punchInAsManager"
						}
					}
				},
				{
					"name": "POST Users Punch Out",
					"value": "POST Users Punch Out",
					"action": "Punch User out",
					"description": "The specified user will be punched out from duty.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"userId\"]}}/punchOut"
						}
					}
				},
				{
					"name": "GET Users Setup Progress",
					"value": "GET Users Setup Progress",
					"action": "Gets setup progress of a specific user.",
					"description": "Gets setup progress of a specific user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"userId\"]}}/setupProgress"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"GET Users"
					]
				}
			}
		},
		{
			"displayName": "PUT /users/{userId}/changePassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"PUT Users Change Password"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "User ID of user whose password should be changed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"PUT Users Change Password"
					]
				}
			}
		},
		{
			"displayName": "Current Password",
			"name": "currentPassword",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "currentPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"PUT Users Change Password"
					]
				}
			}
		},
		{
			"displayName": "New Password",
			"name": "newPassword",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "newPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"PUT Users Change Password"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{userId}/checkPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"POST Users Check Permissions"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "ID of the user to check permissions for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"POST Users Check Permissions"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "teamId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"POST Users Check Permissions"
					]
				}
			}
		},
		{
			"displayName": "Items",
			"name": "items",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "items",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"POST Users Check Permissions"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{userId}/dutyStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"GET Users Duty Status"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "Identifier of the user to get. Use 'Me' to get information about the currently logged in user. This is not possible with an api key.\r\nCan also be an email address of a user in the team or the unique id of an according user object.”",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"GET Users Duty Status"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{userId}/image",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"GET Users Image"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"GET Users Image"
					]
				}
			}
		},
		{
			"displayName": "Height",
			"name": "height",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "height",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"GET Users Image"
					]
				}
			}
		},
		{
			"displayName": "Width",
			"name": "width",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "width",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"GET Users Image"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{userId}/image",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"POST Users Image"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "Id of the user.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"POST Users Image"
					]
				}
			}
		},
		{
			"displayName": "PUT /users/{userId}/profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"PUT Users Profile"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "ID of user to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"PUT Users Profile"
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
						"Users"
					],
					"operation": [
						"PUT Users Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{userId}/punchIn",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"POST Users Punch In"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "Identifier of the user to punch in. Use 'Me' to get information about the currently logged in\r\nuser. This is not possible with an api key. Can also be an email address of a user in the team or the unique id of an according user object.”",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"POST Users Punch In"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{userId}/punchInAsManager",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"POST Users Punch In As Manager"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "Identifier of the user to punch in. Use 'Me' to get information about the currently logged in\r\nuser. This is not possible with an api key. Can also be an email address of a user in the team or the unique id of an according user object.”",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"POST Users Punch In As Manager"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{userId}/punchOut",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"POST Users Punch Out"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "Identifier of the user to punch out. Use 'Me' to get information about the currently logged in\r\nuser. This is not possible with an api key. Can also be an email address of a user in the team or the unique id of an according user object.”",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"POST Users Punch Out"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{userId}/setupProgress",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"GET Users Setup Progress"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "ID of the user the progress should be retrieved for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"GET Users Setup Progress"
					]
				}
			}
		},
];
