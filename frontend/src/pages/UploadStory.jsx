import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { storyService } from '../services/story.service';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select } from '../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';
import { Loader2, AlertCircle } from 'lucide-react';

export const UploadStory = () => {
  const { user, isAuthenticated, updateUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [existingStory, setExistingStory] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    bangladeshLocation: '',
    bangladeshPincode: '',
    currentLocation: '',
    storyText: '',
    storyLanguage: 'english',
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    // Auto-fill name and phone from user data
    setFormData(prev => ({
      ...prev,
      name: user?.name || '',
      phone: user?.phone || '',
    }));

    // Check if user already has a story
    if (user?.hasSubmittedStory) {
      fetchExistingStory();
    }
  }, [user, isAuthenticated, navigate]);

  const fetchExistingStory = async () => {
    try {
      const response = await storyService.getMyStory();
      setExistingStory(response.data.story);
      setFormData({
        name: response.data.story.name,
        phone: response.data.story.phone,
        bangladeshLocation: response.data.story.bangladeshLocation,
        bangladeshPincode: response.data.story.bangladeshPincode || '',
        currentLocation: response.data.story.currentLocation,
        storyText: response.data.story.storyText,
        storyLanguage: response.data.story.storyLanguage,
      });
    } catch (error) {
      console.error('Error fetching story:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (existingStory && !isEditing) {
        toast.info('You already have a submitted story. Click Edit to make changes.');
        setLoading(false);
        return;
      }

      if (existingStory && isEditing) {
        // Update existing story
        await storyService.updateStory(existingStory._id, formData);
        toast.success('Story updated successfully!');
        setIsEditing(false);
        fetchExistingStory();
      } else {
        // Create new story
        await storyService.createStory(formData);
        toast.success('Story submitted successfully!');
        
        // Update user's hasSubmittedStory flag
        updateUser({ ...user, hasSubmittedStory: true });
        
        navigate('/stories');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.errors?.[0]?.message || 
                          'Failed to submit story. Please try again.';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete your story? This action cannot be undone.')) {
      return;
    }

    setLoading(true);
    try {
      await storyService.deleteStory(existingStory._id);
      toast.success('Story deleted successfully');
      updateUser({ ...user, hasSubmittedStory: false });
      setExistingStory(null);
      setFormData({
        name: user?.name || '',
        phone: user?.phone || '',
        bangladeshLocation: '',
        bangladeshPincode: '',
        currentLocation: '',
        storyText: '',
        storyLanguage: 'english',
      });
    } catch (error) {
      toast.error('Failed to delete story');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">
              {existingStory ? 'Your Story' : 'Share Your Story'}
            </CardTitle>
            <CardDescription>
              {existingStory 
                ? 'View or edit your displacement story' 
                : 'Document your experience of displacement from Bangladesh. Your story will help preserve this important history.'}
            </CardDescription>
            {existingStory && !isEditing && (
              <div className="flex items-center gap-2 p-4 bg-blue-50 border border-blue-200 rounded-md mt-4">
                <AlertCircle className="h-5 w-5 text-blue-600" />
                <p className="text-sm text-blue-800">
                  You have already submitted your story. You can edit or delete it below.
                </p>
              </div>
            )}
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name - Auto-filled */}
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={!isEditing && existingStory}
                  required
                  placeholder="Your full name"
                />
                <p className="text-xs text-muted-foreground">
                  Auto-filled from your account
                </p>
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!isEditing && existingStory}
                  required
                  placeholder="+91-9876543210"
                />
              </div>

              {/* Bangladesh Location */}
              <div className="space-y-2">
                <Label htmlFor="bangladeshLocation">Location in Bangladesh *</Label>
                <Input
                  id="bangladeshLocation"
                  name="bangladeshLocation"
                  type="text"
                  value={formData.bangladeshLocation}
                  onChange={handleChange}
                  disabled={!isEditing && existingStory}
                  required
                  placeholder="e.g., Dhaka, Chittagong, Sylhet"
                />
                <p className="text-xs text-muted-foreground">
                  The city or region you lived in Bangladesh
                </p>
              </div>

              {/* Bangladesh Pincode (Optional) */}
              <div className="space-y-2">
                <Label htmlFor="bangladeshPincode">Pincode/Postal Code (Optional)</Label>
                <Input
                  id="bangladeshPincode"
                  name="bangladeshPincode"
                  type="text"
                  value={formData.bangladeshPincode}
                  onChange={handleChange}
                  disabled={!isEditing && existingStory}
                  placeholder="e.g., 1000"
                />
              </div>

              {/* Current Location */}
              <div className="space-y-2">
                <Label htmlFor="currentLocation">Current Location in India *</Label>
                <Input
                  id="currentLocation"
                  name="currentLocation"
                  type="text"
                  value={formData.currentLocation}
                  onChange={handleChange}
                  disabled={!isEditing && existingStory}
                  required
                  placeholder="e.g., Kolkata, West Bengal"
                />
                <p className="text-xs text-muted-foreground">
                  Your current city and state in India
                </p>
              </div>

              {/* Story Language */}
              <div className="space-y-2">
                <Label htmlFor="storyLanguage">Story Language *</Label>
                <Select
                  id="storyLanguage"
                  name="storyLanguage"
                  value={formData.storyLanguage}
                  onChange={handleChange}
                  disabled={!isEditing && existingStory}
                  required
                >
                  <option value="english">English</option>
                  <option value="bengali">Bengali (বাংলা)</option>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Choose the language you want to write your story in. Translation will be provided automatically.
                </p>
              </div>

              {/* Story Text */}
              <div className="space-y-2">
                <Label htmlFor="storyText">Your Story *</Label>
                <Textarea
                  id="storyText"
                  name="storyText"
                  value={formData.storyText}
                  onChange={handleChange}
                  disabled={!isEditing && existingStory}
                  required
                  rows={12}
                  maxLength={10000}
                  placeholder="Share your experience of displacement, your journey, challenges faced, and your life now..."
                  className="resize-y"
                />
                <p className="text-xs text-muted-foreground">
                  {formData.storyText.length}/10000 characters
                </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                {existingStory ? (
                  <>
                    {isEditing ? (
                      <>
                        <Button type="submit" disabled={loading} className="flex-1">
                          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                          Save Changes
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => {
                            setIsEditing(false);
                            fetchExistingStory();
                          }}
                          disabled={loading}
                        >
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button
                          type="button"
                          onClick={() => setIsEditing(true)}
                          className="flex-1"
                        >
                          Edit Story
                        </Button>
                        <Button
                          type="button"
                          variant="destructive"
                          onClick={handleDelete}
                          disabled={loading}
                        >
                          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                          Delete Story
                        </Button>
                      </>
                    )}
                  </>
                ) : (
                  <Button type="submit" disabled={loading} className="w-full">
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Submit Story
                  </Button>
                )}
              </div>

              {existingStory && existingStory.translatedText && (
                <div className="mt-8 p-4 bg-muted rounded-lg">
                  <h3 className="font-semibold mb-2">
                    Translated Version ({formData.storyLanguage === 'english' ? 'Bengali' : 'English'})
                  </h3>
                  <p className="text-sm whitespace-pre-wrap">{existingStory.translatedText}</p>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
