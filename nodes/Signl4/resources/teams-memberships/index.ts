import type { INodeProperties } from 'n8n-workflow';

export const teamsMembershipsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					]
				}
			},
			"options": [
				{
					"name": "GET Teams Memberships",
					"value": "GET Teams Memberships",
					"action": "Get all invites of a team.",
					"description": "Get all invites of a team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/memberships"
						}
					}
				},
				{
					"name": "POST Teams Memberships",
					"value": "POST Teams Memberships",
					"action": "Invite users to a team",
					"description": "Invite users to a team",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/memberships"
						}
					}
				},
				{
					"name": "POST Teams Memberships Resend Invite Mail",
					"value": "POST Teams Memberships Resend Invite Mail",
					"action": "Sends invite email again if an invite exists",
					"description": "Sends invite email again if an invite exists",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/memberships/resendInviteMail"
						}
					}
				},
				{
					"name": "DELETE Teams Memberships",
					"value": "DELETE Teams Memberships",
					"action": "Removes a user or invitation from a team, and may delete the user if he is not in any team.",
					"description": "Removes a user or invitation from a team, and may delete the user if he is not in any team.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/memberships/{{$parameter[\"userId\"]}}"
						}
					}
				},
				{
					"name": "PUT Teams Memberships",
					"value": "PUT Teams Memberships",
					"action": "Update user's team membership.",
					"description": "Updates the user's team membership. You can move the user to another team within the subscription\r\nand/or change the user's role.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/teams/{{$parameter[\"teamId\"]}}/memberships/{{$parameter[\"userId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /teams/{teamId}/memberships",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"GET Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "Team ID of team you want to request.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"GET Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{teamId}/memberships",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"POST Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "Id of team the user should be invited to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"POST Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "Inviter ID",
			"name": "inviterId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "inviterId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"POST Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "Invites",
			"name": "invites",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "invites",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"POST Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{teamId}/memberships/resendInviteMail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"POST Teams Memberships Resend Invite Mail"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "Team ID of team with invited user.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"POST Teams Memberships Resend Invite Mail"
					]
				}
			}
		},
		{
			"displayName": "Inviter ID",
			"name": "inviterId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "inviterId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"POST Teams Memberships Resend Invite Mail"
					]
				}
			}
		},
		{
			"displayName": "User Mail",
			"name": "userMail",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userMail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"POST Teams Memberships Resend Invite Mail"
					]
				}
			}
		},
		{
			"displayName": "DELETE /teams/{teamId}/memberships/{userId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"DELETE Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "ID of the team the user should be deleted from",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"DELETE Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "ID of the user that should be deleted",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"DELETE Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "Requester User ID",
			"name": "requesterUserId",
			"description": "User ID of user which will remove the other user.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requesterUserId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"DELETE Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "PUT /teams/{teamId}/memberships/{userId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"PUT Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"required": true,
			"description": "Team the user you want to update belongs to at the moment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"PUT Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "User ID of user you want to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"PUT Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "Requester User ID",
			"name": "requesterUserId",
			"description": "User ID of user which you want to change role with. This must be provided when using an api key. This user must have role administrator (for setting administrator role) or team administrator (for setting  rights.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "requesterUserId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"PUT Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "Is Valid",
			"name": "isValid",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "isValid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"PUT Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "Role ID",
			"name": "roleId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "roleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"PUT Teams Memberships"
					]
				}
			}
		},
		{
			"displayName": "Team ID",
			"name": "teamId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "teamId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Memberships"
					],
					"operation": [
						"PUT Teams Memberships"
					]
				}
			}
		},
];
