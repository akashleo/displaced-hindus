import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { BookOpen, Users, MapPin, Heart } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-primary/10 to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Displaced Hindus Registry
            </h1>
            <p className="text-xl text-muted-foreground">
              Documenting and preserving the stories of Hindu families displaced from Bangladesh to various parts of India
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              {isAuthenticated ? (
                <Button size="lg" asChild>
                  <Link to="/upload-story">Share Your Story</Link>
                </Button>
              ) : (
                <Button size="lg" asChild>
                  <Link to="/register">Get Started</Link>
                </Button>
              )}
              <Button size="lg" variant="outline" asChild>
                <Link to="/stories">Read Stories</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why This Registry Matters</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every story is a piece of history. Together, we preserve the memories and experiences of displaced families.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <BookOpen className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Document Stories</CardTitle>
                <CardDescription>
                  Share your personal experience of displacement and resettlement
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Build Community</CardTitle>
                <CardDescription>
                  Connect with others who share similar experiences
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <MapPin className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Track Migration</CardTitle>
                <CardDescription>
                  Visualize displacement patterns across regions
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Heart className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Preserve History</CardTitle>
                <CardDescription>
                  Keep these important stories alive for future generations
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple steps to share your story and contribute to this important registry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
                1
              </div>
              <h3 className="text-xl font-semibold">Create Account</h3>
              <p className="text-muted-foreground">
                Register with your basic information to get started
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
                2
              </div>
              <h3 className="text-xl font-semibold">Share Your Story</h3>
              <p className="text-muted-foreground">
                Fill out the form with your displacement experience in Bengali or English
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
                3
              </div>
              <h3 className="text-xl font-semibold">Contribute to History</h3>
              <p className="text-muted-foreground">
                Your story becomes part of a permanent historical record
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 md:p-12">
              <div className="max-w-3xl mx-auto text-center space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">
                  Your Story Matters
                </h2>
                <p className="text-lg opacity-90">
                  Join hundreds of others in documenting this important chapter of history. 
                  Every story adds to our collective understanding and preservation of these experiences.
                </p>
                <div className="pt-4">
                  {isAuthenticated ? (
                    <Button size="lg" variant="secondary" asChild>
                      <Link to="/upload-story">Upload Your Story Now</Link>
                    </Button>
                  ) : (
                    <Button size="lg" variant="secondary" asChild>
                      <Link to="/register">Register to Share Your Story</Link>
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};
