import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { storyService } from '../services/story.service';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Loader2, MapPin, Calendar, ArrowLeft, Languages } from 'lucide-react';
import { toast } from 'sonner';

export const StoryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTranslation, setShowTranslation] = useState(false);

  useEffect(() => {
    fetchStory();
  }, [id]);

  const fetchStory = async () => {
    try {
      const response = await storyService.getStory(id);
      setStory(response.data.story);
    } catch (error) {
      toast.error('Failed to load story');
      console.error('Error fetching story:', error);
      navigate('/stories');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-12 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!story) {
    return null;
  }

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => navigate('/stories')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Stories
        </Button>

        {/* Story Card */}
        <Card>
          <CardHeader>
            <div className="space-y-4">
              <div>
                <CardTitle className="text-3xl mb-2">{story.name}</CardTitle>
                <CardDescription className="text-base space-y-2">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>
                      <strong>From:</strong> {story.bangladeshLocation}
                      {story.bangladeshPincode && ` (${story.bangladeshPincode})`}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>
                      <strong>Current Location:</strong> {story.currentLocation}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>
                      <strong>Submitted:</strong>{' '}
                      {new Date(story.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Languages className="h-4 w-4 mr-2" />
                    <span>
                      <strong>Language:</strong>{' '}
                      <span className="capitalize">{story.storyLanguage}</span>
                    </span>
                  </div>
                </CardDescription>
              </div>

              {/* Translation Toggle */}
              {story.translatedText && (
                <div className="flex items-center space-x-2 pt-2 border-t">
                  <Button
                    variant={!showTranslation ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setShowTranslation(false)}
                  >
                    Original ({story.storyLanguage === 'english' ? 'English' : 'Bengali'})
                  </Button>
                  <Button
                    variant={showTranslation ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setShowTranslation(true)}
                  >
                    Translation ({story.storyLanguage === 'english' ? 'Bengali' : 'English'})
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm md:prose-base max-w-none">
              <h3 className="text-xl font-semibold mb-4">
                {showTranslation ? 'Translated Story' : 'Story'}
              </h3>
              <div className="whitespace-pre-wrap text-foreground leading-relaxed">
                {showTranslation ? story.translatedText : story.storyText}
              </div>
            </div>

            {/* Contact Info */}
            {story.phone && (
              <div className="mt-8 pt-6 border-t">
                <h4 className="text-sm font-semibold mb-2">Contact Information</h4>
                <p className="text-sm text-muted-foreground">
                  Phone: {story.phone}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Additional Info */}
        <Card className="bg-muted/50">
          <CardContent className="py-6">
            <p className="text-sm text-muted-foreground text-center">
              This story is part of the Displaced Hindus Registry, documenting the experiences
              of families displaced from Bangladesh. Every story helps preserve this important
              history for future generations.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
