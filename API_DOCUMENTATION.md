# Synergy Agents API Documentation

**Version:** 1.1.0
**Base URL:** `https://api.corporatesynergysolutions.com/api/v1`

## ID Standards: External IDs (EID)

**IMPORTANT:** For security purposes, this API **never exposes sequential database IDs** to the client side (frontend). Instead, all resources are identified by **External IDs (EIDs)** - unique, non-sequential identifiers.

- **Frontend/API Layer:** Only EIDs are used (e.g., `usr_abc123`, `agt_xyz789`, `conv_abc123`)
- **Backend/Database Layer:** Sequential IDs are used internally and never exposed
- **Request Flow:** Client sends EID → Server maps EID to internal ID → Server processes request → Server returns EID

**EID Format:**
- Companies/Clients: `cmp_[alphanumeric]`
- Users: `usr_[alphanumeric]`
- Agents: `agt_[alphanumeric]`
- Conversations: `conv_[alphanumeric]`
- Knowledge Bases: `kb_[alphanumeric]`
- Documents: `doc_[alphanumeric]`
- Widgets: `wdg_[alphanumeric]`
- Invoices: `inv_[alphanumeric]`
- Tools: `tool_[alphanumeric]`

---

# Part 1: Client Portal API Endpoints

**Authentication:** Bearer token in `Authorization` header
```
Authorization: Bearer {access_token}
```

## Table of Contents

1. [Authentication](#authentication)
2. [Dashboard](#dashboard)
3. [Agents](#agents)
4. [Conversations & Logs](#conversations--logs)
5. [Knowledge Base](#knowledge-base)
6. [Analytics & Reports](#analytics--reports)
7. [Team Management](#team-management)
8. [User Settings](#user-settings)
9. [Widgets](#widgets)
10. [Billing](#billing)
11. [Support](#support)
12. [Notifications](#notifications)

---

## Authentication

### Login
```
POST /auth/login
```

**Request Body:**
```json
{
  "email": "user@company.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "eid": "usr_abc123",
      "email": "user@company.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "client_admin",
      "companyEid": "cmp_xyz456",
      "company": {
        "eid": "cmp_xyz456",
        "name": "Acme Corp",
        "slug": "acme-corp",
        "status": "active"
      }
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 3600
  }
}
```

---

### Refresh Token
```
POST /auth/refresh
```

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Logout
```
POST /auth/logout
```

---

## Dashboard

### Get Dashboard Overview
```
GET /dashboard/overview
```

**Query Parameters:**
- `dateRange` (optional): `last_7_days`, `last_30_days`, `last_90_days`, `custom`

**Response:**
```json
{
  "success": true,
  "data": {
    "company": {
      "eid": "cmp_xyz456",
      "name": "Acme Corp",
      "agentCount": 2
    },
    "kpis": {
      "totalConversations": 1247,
      "conversationsChange": 23.5,
      "totalConversions": 143,
      "avgResponseTime": 135
    },
    "recentActivity": [
      {
        "eid": "act_xyz123",
        "type": "agent_deployed",
        "title": "Customer Support Pro deployed",
        "timestamp": "2024-11-24T10:32:00Z"
      }
    ]
  }
}
```

---

## Agents

### List Agents
```
GET /agents
```

**Response:**
```json
{
  "success": true,
  "data": {
    "agents": [
      {
        "eid": "agt_xyz789",
        "name": "Customer Support Pro",
        "status": "active",
        "templateType": "deflector",
        "channelType": "chat",
        "isLive": true,
        "messageCount": 854,
        "deployedAt": "2024-11-01T00:00:00Z"
      }
    ]
  }
}
```

---

### Get Agent Details
```
GET /agents/{agentEid}
```

**Path Parameters:**
- `agentEid`: Agent External ID

**Response:**
```json
{
  "success": true,
  "data": {
    "agent": {
      "eid": "agt_xyz789",
      "name": "Customer Support Pro",
      "status": "active",
      "model": "gpt-4",
      "systemPrompt": "You are a helpful customer support agent...",
      "welcomeMessage": "Hi! How can I help you today?",
      "dailyBudget": 50.00,
      "currentDailySpend": 12.50,
      "tools": [
        {
          "eid": "tool_kb123",
          "name": "HubSpot Lead Sync",
          "type": "CRM",
          "method": "POST",
          "url": "https://api.hubapi.com/...",
          "authType": "api_key",
          "headers": [
            { "key": "Content-Type", "value": "application/json" }
          ],
          "isEnabled": true
        }
      ],
      "evaluationMetrics": [
        {
          "eid": "em_123",
          "name": "Booking Success",
          "type": "binary",
          "weight": 50,
          "guidance": "Did the agent book a meeting?",
          "successCriteria": "User clicked calendar link"
        }
      ],
      "dataCollectionPoints": [
        {
          "eid": "dp_456",
          "name": "Customer Name",
          "type": "string",
          "required": true,
          "collectionContext": "Introduction",
          "validationRules": "Two words minimum"
        }
      ]
    }
  }
}
```

---

### Request New Agent
```
POST /agents/request
```

**Request Body:**
```json
{
  "packageId": "starter",
  "agentType": "deflector",
  "channelPreference": "chat",
  "businessGoal": "Reduce support ticket volume by 30%",
  "knowledgeSource": "existing"
}
```

---

### Get Agent Performance
```
GET /agents/{agentEid}/performance
```

---

## Conversations & Logs

### List Conversations
```
GET /conversations
```

**Query Parameters:**
- `agentEid` (optional): Filter by agent
- `status` (optional): `active`, `completed`
- `search` (optional): Search text

**Response:**
```json
{
  "success": true,
  "data": {
    "conversations": [
      {
        "eid": "conv_abc123",
        "agentEid": "agt_xyz789",
        "agentName": "Customer Support Pro",
        "companyEid": "cmp_xyz456",
        "companyName": "Acme Corp",
        "status": "completed",
        "userName": "Sarah Johnson",
        "sentimentLabel": "positive",
        "startedAt": "2024-11-24T10:32:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 854
    }
  }
}
```

---

### Get Conversation Details
```
GET /conversations/{conversationEid}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "conversation": {
      "eid": "conv_abc123",
      "status": "completed",
      "companyEid": "cmp_xyz456",
      "messages": [
        {
          "eid": "msg_abc001",
          "role": "user",
          "content": "Hi, I need help with my order #12345"
        },
        {
          "eid": "msg_abc002",
          "role": "agent",
          "content": "Hello Sarah! I'd be happy to help you with that."
        }
      ]
    }
  }
}
```

---

## Knowledge Base

### List Knowledge Bases
```
GET /knowledge-bases
```

**Response:**
```json
{
  "success": true,
  "data": {
    "knowledgeBases": [
      {
        "eid": "kb_abc123",
        "name": "Product Documentation",
        "totalDocuments": 45,
        "lastSyncedAt": "2024-11-24T08:00:00Z"
      }
    ]
  }
}
```

---

### Upload Document
```
POST /knowledge-bases/{knowledgeBaseEid}/documents
```

**Content-Type:** `multipart/form-data`

**Request Body:**
```
file: [Binary file data]
```

---

## Analytics & Reports

### Get Analytics Overview
```
GET /analytics/overview
```

**Response:**
```json
{
  "success": true,
  "data": {
    "summary": {
      "totalConversations": 1247,
      "totalMessages": 4988,
      "avgSentimentScore": 0.85
    },
    "timeSeries": [
      {
        "date": "2024-11-24",
        "conversations": 45,
        "avgSentiment": 0.87
      }
    ],
    "topicClusters": [
      {
        "topic": "Refund Requests",
        "volume": 342,
        "sentiment": 0.3
      }
    ]
  }
}
```

---

## Team Management

### List Team Members
```
GET /team/members
```

**Response:**
```json
{
  "success": true,
  "data": {
    "members": [
      {
        "eid": "usr_abc123",
        "email": "user@company.com",
        "role": "client_admin",
        "status": "active"
      }
    ]
  }
}
```

### Invite Team Member
```
POST /team/invitations
```

**Request Body:**
```json
{
  "email": "newuser@company.com",
  "role": "client_user"
}
```

---

## User Settings

### Get Portal Settings
```
GET /settings/portal
```

### Update Portal Settings
```
PATCH /settings/portal
```

**Request Body:**
```json
{
  "brandColor": "#3b82f6",
  "portalTitle": "My Agent Portal"
}
```

---

## Widgets

### List Widgets
```
GET /widgets
```

**Response:**
```json
{
  "success": true,
  "data": {
    "widgets": [
      {
        "eid": "wdg_abc123",
        "name": "Website Chat Widget",
        "agentId": 789, // Legacy numeric ID might exist in internal mapping
        "agentEid": "agt_xyz789",
        "apiKey": "wdg_key_***456"
      }
    ]
  }
}
```

### Get Widget Details
```
GET /widgets/{widgetEid}
```

---

## Billing

### Get Subscription Details
```
GET /billing/subscription
```

**Response:**
```json
{
  "success": true,
  "data": {
    "subscription": {
      "eid": "sub_abc123",
      "planType": "standard",
      "status": "active",
      "billingCycle": "monthly",
      "totalMonthlyPrice": 448.00,
      "nextBillingDate": "2024-12-01T00:00:00Z"
    }
  }
}
```

### List Invoices
```
GET /billing/invoices
```

---

## Support

### List Support Tickets
```
GET /support/tickets
```

### Create Support Ticket
```
POST /support/tickets
```

**Request Body:**
```json
{
  "subject": "Need help with widget",
  "description": "How do I change the colors?",
  "priority": "normal"
}
```

---

## Notifications

### Get Notifications
```
GET /notifications
```

---

# Part 2: Super Admin API Endpoints

**Authentication:** Super Admin Bearer token in `Authorization` header
**Access:** All endpoints require `role: super_admin`

## Platform Configuration

### Get Platform Settings
```
GET /platform/settings
```

**Response:**
```json
{
  "success": true,
  "data": {
    "settings": [
      {
        "eid": "set_abc123",
        "key": "base_agent_price",
        "value": "299.00"
      }
    ]
  }
}
```

---

## Client Management

### List Clients
```
GET /clients
```

**Response:**
```json
{
  "success": true,
  "data": {
    "clients": [
      {
        "eid": "cmp_xyz789",
        "name": "Acme Corp",
        "status": "active",
        "mrr": 448.00
      }
    ]
  }
}
```

---

## Impersonation

### Start Impersonation
```
POST /impersonation/sessions
```

**Request Body:**
```json
{
  "companyEid": "cmp_456",
  "reason": "Troubleshooting"
}
```

---

## System Monitoring

### Get Error Logs
```
GET /monitoring/errors
```

### Get System Health
```
GET /monitoring/health
```

---

## Admin Tasks

### List Admin Tasks
```
GET /tasks
```

**Response:**
```json
{
  "success": true,
  "data": {
    "tasks": [
      {
        "eid": "tsk_abc123",
        "title": "Follow up with Acme Corp",
        "status": "open"
      }
    ]
  }
}
```

---

## Error Responses (Common)

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request parameters"
  }
}
```

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `UNAUTHORIZED` | 401 | Invalid or missing token |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests |

**Last Updated:** 2024-11-24  
**API Version:** v1.1  
**Support:** api-support@corporatesynergysolutions.com