import mongoose from 'mongoose';

const storySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true // Ensures one story per user
  },
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'Please provide a phone number'],
    trim: true
  },
  bangladeshLocation: {
    type: String,
    required: [true, 'Please provide your location in Bangladesh'],
    trim: true
  },
  bangladeshPincode: {
    type: String,
    trim: true
  },
  currentLocation: {
    type: String,
    required: [true, 'Please provide your current location'],
    trim: true
  },
  storyText: {
    type: String,
    required: [true, 'Please provide your story'],
    maxlength: [10000, 'Story cannot be more than 10000 characters']
  },
  storyLanguage: {
    type: String,
    enum: ['bengali', 'english'],
    required: [true, 'Please specify the language'],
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
}, {
  timestamps: true
});

// Index for better query performance
storySchema.index({ userId: 1 });
storySchema.index({ currentLocation: 1 });
storySchema.index({ bangladeshLocation: 1 });
storySchema.index({ createdAt: -1 });

const Story = mongoose.model('Story', storySchema);

export default Story;
