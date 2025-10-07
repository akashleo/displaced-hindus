# Database Schema Documentation

## Overview

The Displaced Hindus Registry uses MongoDB as its database. The database consists of two main collections: `users` and `stories`.

## Database Name

```
displacedhindus
```

## Collections

### 1. Users Collection

Stores user account information and authentication details.

#### Schema Definition

```javascript
{
  _id: ObjectId,
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false // Hidden by default in queries
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  hasSubmittedStory: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

#### Indexes
- `email`: Unique index for fast lookups and uniqueness constraint
- `createdAt`: For sorting users by registration date

#### Example Document

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Rajesh Kumar",
  "email": "rajesh.kumar@example.com",
  "password": "$2a$10$HASHED_PASSWORD_HERE",
  "phone": "+91-9876543210",
  "hasSubmittedStory": true,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

### 2. Stories Collection

Stores displacement stories submitted by users.

#### Schema Definition

```javascript
{
  _id: ObjectId,
  userId: {
    type: ObjectId,
    ref: 'User',
    required: true,
    unique: true // Ensures one story per user
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  bangladeshLocation: {
    type: String,
    required: true,
    trim: true
  },
  bangladeshPincode: {
    type: String,
    trim: true,
    default: null
  },
  currentLocation: {
    type: String,
    required: true,
    trim: true
  },
  storyText: {
    type: String,
    required: true,
    maxlength: 10000
  },
  storyLanguage: {
    type: String,
    enum: ['bengali', 'english'],
    required: true,
    default: 'english'
  },
  translatedText: {
    type: String,
    default: null
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

#### Indexes
- `userId`: Unique index to enforce one story per user
- `currentLocation`: For location-based queries
- `bangladeshLocation`: For origin location queries
- `createdAt`: For sorting stories chronologically
- Compound index on `(currentLocation, createdAt)` for efficient filtered queries

#### Example Document

```json
{
  "_id": "607f1f77bcf86cd799439012",
  "userId": "507f1f77bcf86cd799439011",
  "name": "Rajesh Kumar",
  "phone": "+91-9876543210",
  "bangladeshLocation": "Dhaka",
  "bangladeshPincode": "1000",
  "currentLocation": "Kolkata, West Bengal",
  "storyText": "I was born in Dhaka in 1965. My family had lived there for generations...",
  "storyLanguage": "english",
  "translatedText": "আমি ১৯৬৫ সালে ঢাকায় জন্মগ্রহণ করি। আমার পরিবার প্রজন্মের পর প্রজন্ম ধরে সেখানে বাস করত...",
  "isVerified": false,
  "createdAt": "2024-01-15T11:00:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z"
}
```

## Relationships

### User ↔ Story Relationship
- **Type**: One-to-One
- **Implementation**: Each story document contains a `userId` field that references the `users` collection
- **Constraint**: The `userId` field in stories collection has a unique index, ensuring one story per user

```javascript
// Population example in Mongoose
Story.findById(storyId).populate('userId', 'name email')
```

## Data Integrity Rules

### Users Collection
1. **Email Uniqueness**: Each email must be unique across all users
2. **Password Security**: Passwords are hashed using bcrypt before storage
3. **Required Fields**: name, email, password, and phone are mandatory

### Stories Collection
1. **One Story Per User**: Enforced by unique index on `userId`
2. **Story Length**: Maximum 10,000 characters for story text
3. **Language Validation**: Only 'bengali' or 'english' allowed
4. **User Reference**: Every story must be linked to a valid user

## Aggregation Pipelines

### Dashboard Statistics

```javascript
// Total stories by current location
db.stories.aggregate([
  {
    $group: {
      _id: "$currentLocation",
      count: { $sum: 1 }
    }
  },
  { $sort: { count: -1 } },
  { $limit: 10 }
])

// Stories by language
db.stories.aggregate([
  {
    $group: {
      _id: "$storyLanguage",
      count: { $sum: 1 }
    }
  }
])
```

## Migration Patterns

### Location Data
```javascript
// Migration pattern from Bangladesh to India
db.stories.aggregate([
  {
    $group: {
      _id: {
        from: "$bangladeshLocation",
        to: "$currentLocation"
      },
      count: { $sum: 1 }
    }
  },
  { $sort: { count: -1 } }
])
```

## Backup and Recovery

### Backup Strategy
1. **Daily Backups**: Automated daily backups of the entire database
2. **Point-in-time Recovery**: Enable MongoDB oplog for point-in-time recovery
3. **Backup Storage**: Store backups in a separate location/cloud storage

### Backup Commands

```bash
# Backup entire database
mongodump --db displacedhindus --out /backup/$(date +%Y%m%d)

# Restore from backup
mongorestore --db displacedhindus /backup/20240115

# Export specific collection to JSON
mongoexport --db displacedhindus --collection stories --out stories.json

# Import from JSON
mongoimport --db displacedhindus --collection stories --file stories.json
```

## Performance Considerations

### Indexing Strategy
1. **Single Field Indexes**: On frequently queried fields (email, userId)
2. **Compound Indexes**: For complex queries (location + date)
3. **Text Indexes**: Consider adding for full-text search on story content

### Query Optimization
1. Use projection to limit returned fields
2. Implement pagination for large result sets
3. Use aggregation framework for complex statistics

### Scaling Considerations
1. **Sharding**: Can shard on `userId` for horizontal scaling
2. **Read Replicas**: For read-heavy workloads
3. **Caching**: Implement Redis for frequently accessed data

## Security Considerations

1. **Field-level Security**: Password field is excluded from queries by default
2. **Data Encryption**: Consider encryption at rest for sensitive data
3. **Access Control**: Implement role-based access control (RBAC)
4. **Audit Logging**: Track all data modifications

## Future Schema Enhancements

### Potential Additional Fields

#### Users Collection
- `profilePicture`: URL to user's profile image
- `emailVerified`: Boolean for email verification status
- `role`: User role (user, admin, moderator)
- `lastLogin`: Timestamp of last login

#### Stories Collection
- `images`: Array of image URLs
- `documents`: Array of document URLs
- `tags`: Array of categorization tags
- `viewCount`: Number of times story has been viewed
- `reactions`: Object containing reaction counts
- `moderationStatus`: Status of content moderation
- `moderatorNotes`: Notes from content moderators

### Potential New Collections

1. **Comments Collection**: For story comments
2. **Reports Collection**: For content reporting
3. **Analytics Collection**: For tracking user behavior
4. **Notifications Collection**: For user notifications
