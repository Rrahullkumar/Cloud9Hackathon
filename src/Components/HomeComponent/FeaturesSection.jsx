import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTeamSearch } from '../../hooks/useTeamSearch';

gsap.registerPlugin(ScrollTrigger);

const FeaturesSection = () => {
    const navigate = useNavigate();
    const sectionRef = useRef(null);
    const cardsGridRef = useRef(null);
    const rightPanelRef = useRef(null);
    
    const [placeholder, setPlaceholder] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showResults, setShowResults] = useState(false);

    const { searchResults, isSearching, error, searchTeams } = useTeamSearch();

    const teamNames = [
        'Search Cloud9...',
        'Search G2 Esports...',
        'Search Team Liquid...',
        'Search FNATIC...',
        'Search T1...',
        'Search NRG...'
    ];

    // Typing effect
    useEffect(() => {
        const currentText = teamNames[currentIndex];
        const timeout = setTimeout(() => {
            if (!isDeleting) {
                setPlaceholder(currentText.substring(0, placeholder.length + 1));
                
                if (placeholder === currentText) {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                setPlaceholder(currentText.substring(0, placeholder.length - 1));
                
                if (placeholder === '') {
                    setIsDeleting(false);
                    setCurrentIndex((prev) => (prev + 1) % teamNames.length);
                }
            }
        }, isDeleting ? 50 : 150);

        return () => clearTimeout(timeout);
    }, [placeholder, isDeleting, currentIndex]);

    // Search teams with debounce
    useEffect(() => {
        const debounceTimer = setTimeout(async () => {
            if (searchQuery.trim().length >= 2) {
                const results = await searchTeams(searchQuery);
                setShowResults(results.length > 0);
            } else {
                setShowResults(false);
            }
        }, 300);

        return () => clearTimeout(debounceTimer);
    }, [searchQuery]);

    // Scroll animation
    useEffect(() => {
        const section = sectionRef.current;
        const grid = cardsGridRef.current;
        const viewport = rightPanelRef.current;

        if (!section || !grid || !viewport) return;

        const createScroll = () => {
            const isMobile = window.innerWidth <= 1024;

            ScrollTrigger.getAll().forEach(t => {
                if (t.trigger === section) t.kill();
            });

            if (isMobile) {
                gsap.set(grid, { y: 0 });
                return;
            }

            const totalHeight = grid.scrollHeight;
            const viewHeight = viewport.offsetHeight;
            const distance = totalHeight - viewHeight;

            if (distance > 0) {
                gsap.to(grid, {
                    y: -distance,
                    ease: "none",
                    scrollTrigger: {
                        trigger: section,
                        start: "top top",
                        end: `+=${distance}`,
                        pin: true,
                        scrub: 1,
                        invalidateOnRefresh: true,
                    }
                });
            }
        };

        createScroll();

        let resizeTimer;
        const handleResize = () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(createScroll, 200);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            ScrollTrigger.getAll().forEach(t => {
                if (t.trigger === section) t.kill();
            });
        };
    }, []);

    const handleTeamSelect = (team) => {
        console.log('Selected team:', team);
        
        // Navigate to dashboard with team data in state
        navigate('/dashboard', { 
            state: { 
                selectedTeam: team,
                autoLoad: true,
                fromHomepage: true
            } 
        });
        
        setShowResults(false);
        setSearchQuery('');
    };

    const features = [
        {
            title: "Can You Beat This Team?",
            description: "Instant performance analytics reveal team weaknesses and exploitable patterns. Know your opponent's true strength before the match.",
            category: "Performance Analysis",
            gradient: "from-orange-500/20 to-red-500/20",
            image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80"
        },
        {
            title: "Who's on FLAME?",
            description: "Real-time Hot/Cold indicators show which teams are dominating and which are struggling. Catch them at their weakest moment.",
            category: "Live Status Tracking",
            gradient: "from-blue-500/20 to-cyan-500/20",
            image: "https://images.unsplash.com/photo-1551033406-611cf9a28f67?w=800&q=80"
        },
        {
            title: "Auto-Detect Weaknesses",
            description: "AI-powered weakness detection analyzes win rates, streaks, and K/D patterns to identify tactical vulnerabilities automatically.",
            category: "Smart Insights",
            gradient: "from-purple-500/20 to-pink-500/20",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
        },
        {
            title: "Scout's Verdict",
            description: "Get actionable one-line summaries that coaches actually need. No fluff, just tactical intelligence in seconds.",
            category: "Strategic Summary",
            gradient: "from-green-500/20 to-emerald-500/20",
            image: "https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=800&q=80"
        }
    ];

    return (
        <>
            <section
                ref={sectionRef}
                className="flex flex-wrap w-full min-h-screen relative overflow-hidden bg-[#0a0a0a]"
            >
                {/* LEFT SIDE - Sticky Content */}
                <div className="w-full lg:w-2/5 h-screen flex flex-col justify-center px-8 lg:px-20 z-10">
                    <div className="max-w-xl">
                        <div className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-6">
                            Why FLAME?
                        </div>

                        <h2 className="font-serif text-5xl lg:text-6xl font-normal leading-tight mb-8 text-white">
                            Instant Scouting.<br />
                            <em className="text-orange-500 font-serif italic">Zero Effort.</em>
                        </h2>

                        <p className="text-lg leading-relaxed text-gray-300 max-w-md mb-12">
                            Stop wasting 30 minutes analyzing spreadsheets. FLAME gives coaches the tactical intelligence they need in under 5 seconds.
                        </p>

                        <div className="relative group">
                            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20 hover:border-orange-500/50 transition-all">
                                <svg
                                    className="w-5 h-5 text-white/70"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <circle cx="11" cy="11" r="8" strokeWidth="2" />
                                    <path d="m21 21-4.35-4.35" strokeWidth="2" strokeLinecap="round" />
                                </svg>

                                <input
                                    type="text"
                                    placeholder={placeholder}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="bg-transparent border-none outline-none text-white placeholder:text-white/50 text-sm w-64 font-medium"
                                />
                                
                                {isSearching && (
                                    <svg className="animate-spin w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                )}
                            </div>

                            {/* Search Results Dropdown */}
                            {showResults && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1a1a] border border-white/20 rounded-2xl overflow-hidden backdrop-blur-xl shadow-2xl max-h-80 overflow-y-auto z-50">
                                    {searchResults.map((team) => (
                                        <div
                                            key={team.id}
                                            onClick={() => handleTeamSelect(team)}
                                            className="flex items-center gap-4 px-6 py-4 hover:bg-white/10 cursor-pointer transition-colors border-b border-white/5 last:border-b-0"
                                        >
                                            {team.logoUrl ? (
                                                <img 
                                                    src={team.logoUrl} 
                                                    alt={team.name}
                                                    className="w-10 h-10 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                                                    <span className="text-white font-bold text-lg">
                                                        {team.name.charAt(0)}
                                                    </span>
                                                </div>
                                            )}
                                            <div className="flex-1">
                                                <p className="text-white font-medium">{team.name}</p>
                                                <p className="text-gray-400 text-xs">Click to analyze</p>
                                            </div>
                                            <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Error message */}
                            {error && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 backdrop-blur-xl">
                                    <p className="text-red-400 text-sm">{error}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE - Scrollable Cards */}
                <div
                    ref={rightPanelRef}
                    className="w-full lg:w-3/5 h-screen overflow-hidden relative"
                >
                    <div
                        ref={cardsGridRef}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-32 pb-40 pr-0 lg:pr-16 px-8 lg:px-0"
                    >
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="group cursor-pointer"
                            >
                                <div className={`w-full aspect-3/4 bg-gradient-to-br ${feature.gradient} rounded-2xl overflow-hidden mb-6 relative border border-white/10 backdrop-blur-sm transition-all duration-700 group-hover:scale-[1.02] group-hover:border-orange-500/50`}>
                                    <img 
                                        src={feature.image}
                                        alt={feature.title}
                                        className="w-full h-full object-cover mix-blend-overlay opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                                    <div className="absolute top-6 left-6">
                                        <span className="px-4 py-2 bg-black/60 backdrop-blur-md rounded-full text-xs font-mono uppercase tracking-wider text-white border border-white/30">
                                            {feature.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="border-t border-white/10 pt-6">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <h3 className="font-serif text-2xl font-normal text-white mb-3 group-hover:text-orange-500 transition-colors">
                                                {feature.title}
                                            </h3>
                                            <p className="text-sm leading-relaxed text-gray-400">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default FeaturesSection;
