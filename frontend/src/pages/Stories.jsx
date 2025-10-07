import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { storyService } from '../services/story.service';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Loader2, MapPin, Calendar, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { toast } from 'sonner';

export const Stories = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 9,
    total: 0,
    pages: 0,
  });
  const [filters, setFilters] = useState({
    currentLocation: '',
    bangladeshLocation: '',
  });

  useEffect(() => {
    fetchStories();
  }, [pagination.page]);

  const fetchStories = async () => {
    setLoading(true);
    try {
      const params = {
        page: pagination.page,
        limit: pagination.limit,
        ...filters,
      };
      const response = await storyService.getStories(params);
      setStories(response.data.stories);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error('Failed to load stories');
      console.error('Error fetching stories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPagination({ ...pagination, page: 1 });
    fetchStories();
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const truncateText = (text, maxLength = 200) => {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
  };

  return (
    <div className="container py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Stories of Displacement</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Read the personal experiences of Hindu families displaced from Bangladesh
          </p>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Search Stories</CardTitle>
            <CardDescription>Filter stories by location</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Current Location (India)</label>
                  <Input
                    name="currentLocation"
                    placeholder="e.g., Kolkata, Mumbai"
                    value={filters.currentLocation}
                    onChange={handleFilterChange}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Bangladesh Location</label>
                  <Input
                    name="bangladeshLocation"
                    placeholder="e.g., Dhaka, Chittagong"
                    value={filters.bangladeshLocation}
                    onChange={handleFilterChange}
                  />
                </div>
              </div>
              <Button type="submit" className="w-full md:w-auto">
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Stories Grid */}
        {loading ? (
          <div className="flex items-center justify-center min-h-[40vh]">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : stories.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stories.map((story) => (
                <Card key={story._id} className="flex flex-col hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="line-clamp-1">{story.name}</CardTitle>
                    <CardDescription className="space-y-1">
                      <div className="flex items-center text-sm">
                        <MapPin className="h-3 w-3 mr-1" />
                        <span className="line-clamp-1">
                          {story.bangladeshLocation} → {story.currentLocation}
                        </span>
                      </div>
                      <div className="flex items-center text-xs">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(story.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-sm text-muted-foreground mb-4 flex-1">
                      {truncateText(story.storyText)}
                    </p>
                    <Button variant="outline" className="w-full" asChild>
                      <Link to={`/stories/${story._id}`}>Read Full Story</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex items-center justify-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
                  disabled={pagination.page === 1}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
                <div className="flex items-center space-x-1">
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      variant={page === pagination.page ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setPagination({ ...pagination, page })}
                      className="w-10"
                    >
                      {page}
                    </Button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
                  disabled={pagination.page === pagination.pages}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            )}
          </>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">
                No stories found. {filters.currentLocation || filters.bangladeshLocation ? 'Try adjusting your filters.' : 'Be the first to share your story!'}
              </p>
              <Button className="mt-4" asChild>
                <Link to="/upload-story">Share Your Story</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};
