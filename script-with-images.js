// Data Store with Images
const blogPosts = [
    {
        id: 1,
        title: "Exploring Panambur Beach",
        category: "beaches",
        author: "Priya Shetty",
        date: "2025-11-10",
        excerpt: "Discover the pristine shores of Panambur Beach, where golden sands meet the Arabian Sea...",
        content: `Panambur Beach is one of the most popular beaches in Mangaluru, known for its clean sands and scenic beauty. Located just 10 km from the city center, it offers a perfect getaway for families and adventure seekers alike.

The beach is famous for its water sports activities including jet skiing, parasailing, and banana boat rides. The International Kite Festival held here annually attracts participants from around the world.

Best time to visit is during sunset when the sky transforms into shades of orange and pink. The beach has excellent facilities including changing rooms, food stalls serving local delicacies, and parking space.`,
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600"
    },
    {
        id: 2,
        title: "Kudroli Gokarnatheshwara Temple",
        category: "temples",
        author: "Rajesh Bhat",
        date: "2025-11-08",
        excerpt: "A magnificent temple known for its stunning architecture and spiritual significance...",
        content: `The Kudroli Gokarnatheshwara Temple is an architectural marvel built in 1912. The temple is dedicated to Lord Shiva and showcases beautiful Dravidian architecture with intricate carvings and paintings.

The annual Dasara celebration at this temple is legendary, attracting thousands of devotees. The temple is illuminated with thousands of lights, creating a mesmerizing spectacle.

The main deity is a Shivalinga, and the temple complex includes shrines for other deities. The peaceful atmosphere makes it ideal for meditation and spiritual contemplation.`,
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600"
    },
    {
        id: 3,
        title: "Mangalorean Cuisine Guide",
        category: "food",
        author: "Anita D'Souza",
        date: "2025-11-05",
        excerpt: "From spicy seafood to sweet delicacies, explore the flavors of Mangaluru...",
        content: `Mangalorean cuisine is a delightful blend of coastal flavors with influences from Konkani, Tulu, and Beary communities. The cuisine is famous for its extensive use of coconut, seafood, and aromatic spices.

Must-try dishes include Chicken Ghee Roast, Neer Dosa, Kori Rotti, Fish Curry, and Goli Baje. For vegetarians, Patrode, Kadabu, and various vegetable curries are excellent choices.

Popular restaurants to try authentic Mangalorean food include Gajalee, Shetty Lunch Home, Ideal Ice Cream for desserts, and Pabbas for traditional meals. Don't miss the famous Mangalore buns for breakfast!`,
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600"
    },
    {
        id: 4,
        title: "St. Aloysius Chapel",
        category: "culture",
        author: "Maria Fernandes",
        date: "2025-11-03",
        excerpt: "Marvel at the stunning frescoes and paintings in this historic chapel...",
        content: `St. Aloysius Chapel is a masterpiece of religious art, built in 1880. The interior walls and ceiling are completely covered with beautiful paintings depicting the life of St. Aloysius Gonzaga.

Created by Italian Jesuit priest Antonio Moscheni, these paintings are considered among the finest examples of Christian art in India. The chapel's Gothic-style architecture adds to its charm.

Visitors are welcome throughout the day, but photography inside is restricted to preserve the artwork. The chapel is part of St. Aloysius College, one of the oldest educational institutions in Mangaluru.`,
        image: "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?w=600"
    },
    {
        id: 5,
        title: "Tannirbhavi Beach Adventure",
        category: "adventure",
        author: "Vikram Rao",
        date: "2025-11-01",
        excerpt: "Experience thrilling water sports and scenic beauty at this hidden gem...",
        content: `Tannirbhavi Beach, also known as Thannirbhavi, is a tranquil beach located across the Gurupura River. It's less crowded than Panambur, making it perfect for those seeking peace.

The beach offers excellent opportunities for swimming, beach volleyball, and photography. The sunset views here are spectacular, with fishing boats adding to the scenic beauty.

Access is via a bridge over the river, and the journey itself is scenic. Local food stalls serve fresh seafood and tender coconut water. It's an ideal spot for picnics and family outings.`,
        image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600"
    },
    {
        id: 6,
        title: "Kadri Manjunatha Temple",
        category: "temples",
        author: "Suma Hegde",
        date: "2025-10-28",
        excerpt: "One of the oldest temples in Mangaluru with remarkable bronze statues...",
        content: `Kadri Manjunatheshwara Temple dates back to the 10th-11th century and is one of the most ancient temples in the region. It houses a beautiful bronze statue of Lord Manjunatha (Shiva) in a unique seated yogic posture.

The temple complex includes several smaller shrines and a sacred pond. The Kadri Hill behind the temple offers panoramic views of the city and is popular for morning walks.

The temple celebrates various festivals throughout the year, with Shivaratri being the most significant. The peaceful environment and historical importance make it a must-visit destination.`,
        image: "https://cdn1.tripoto.com/media/filter/nl/img/1372949/Image/1666882541_img_1175.jpeg"
    }
];

const destinations = [
    {
        id: 1,
        name: "Panambur Beach",
        description: "Golden sands, water sports, and stunning sunsets",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600",
        details: "Panambur Beach is the most popular beach destination in Mangaluru, offering clean sands, water sports, and family-friendly facilities."
    },
    {
        id: 2,
        name: "Kudroli Temple",
        description: "Magnificent Dravidian architecture and Dasara celebrations",
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600",
        details: "A stunning temple complex known for its beautiful architecture and the famous Dasara festival celebrations."
    },
    {
        id: 3,
        name: "Sultan Battery",
        description: "Historic watchtower with panoramic views",
        image: "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?w=600",
        details: "A 17th-century watchtower built by Tipu Sultan, offering spectacular views of the Gurupura River."
    },
    {
        id: 4,
        name: "Pilikula Nisargadhama",
        description: "Eco-tourism destination with zoo and lake",
        image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600",
        details: "An integrated theme park featuring a zoo, botanical garden, lake, science center, and heritage village."
    },
    {
        id: 5,
        name: "Tannirbhavi Beach",
        description: "Serene beach perfect for peaceful getaways",
        image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600",
        details: "A tranquil beach across the river, ideal for those seeking peace away from crowds."
    },
    {
        id: 6,
        name: "Mangaladevi Temple",
        description: "Ancient temple that gave the city its name",
        image: "https://media-cdn.tripadvisor.com/media/photo-s/0e/4c/b9/43/mangaladevi-temple-mangalore.jpg",
        details: "The historic temple dedicated to Goddess Mangaladevi, from which Mangaluru derives its name."
    }
];

const guides = [
    {
        id: 1,
        name: "Ramesh Kumar",
        specialty: "Beach & Adventure Sports",
        bio: "15 years of experience guiding tourists through Mangaluru's coastal attractions",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300"
    },
    {
        id: 2,
        name: "Lakshmi Nayak",
        specialty: "Cultural & Heritage Tours",
        bio: "Expert in temple architecture and local history with 10+ years experience",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300"
    },
    {
        id: 3,
        name: "Mohammed Shareef",
        specialty: "Food & Cuisine Tours",
        bio: "Culinary expert specializing in authentic Mangalorean food experiences",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300"
    },
    {
        id: 4,
        name: "Deepa Shenoy",
        specialty: "Nature & Eco-Tourism",
        bio: "Naturalist with deep knowledge of Western Ghats ecology and wildlife",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300"
    }
];

const travelStories = [
    {
        id: 1,
        title: "My First Sunset at Tannirbhavi",
        author: "Anonymous Traveler",
        category: "beaches",
        date: "2025-11-12",
        excerpt: "The moment I saw the sun dipping into the Arabian Sea, I knew Mangaluru had stolen my heart...",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600"
    },
    {
        id: 2,
        title: "Discovering Mangalorean Buns",
        author: "Food Enthusiast",
        category: "food",
        date: "2025-11-11",
        excerpt: "My journey to find the perfect Mangalorean bun led me through bustling markets and hidden gems...",
        image: "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=600"
    },
    {
        id: 3,
        title: "Temple Hopping in Kudla",
        author: "Spiritual Seeker",
        category: "temples",
        date: "2025-11-09",
        excerpt: "Each temple told a different story, each prayer echoed with centuries of devotion...",
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600"
    }
];

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    loadFeaturedPosts();
    loadBlogPosts();
    loadDestinations();
    loadGuides();
    loadStories();
});

// Navigation Functions
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update active nav link
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => link.classList.remove('active'));
    
    if (event && event.target) {
        event.target.classList.add('active');
    }
    
    // Close mobile menu if open
    const navLinksContainer = document.getElementById('navLinks');
    navLinksContainer.classList.remove('active');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Load Featured Posts
function loadFeaturedPosts() {
    const container = document.getElementById('featuredPosts');
    const featured = blogPosts.slice(0, 3);
    
    container.innerHTML = featured.map(post => `
        <div class="blog-card" onclick="openBlogModal(${post.id})">
            <div class="blog-image">
                <img src="${post.image}" alt="${post.title}">
            </div>
            <div class="blog-content">
                <div class="blog-meta">
                    <span><i class="fas fa-user"></i> ${post.author}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(post.date)}</span>
                </div>
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <a href="#" class="read-more" onclick="event.stopPropagation(); openBlogModal(${post.id})">
                    Read More <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `).join('');
}

// Load Blog Posts
function loadBlogPosts() {
    const container = document.getElementById('blogPosts');
    
    container.innerHTML = blogPosts.map(post => `
        <div class="blog-card" onclick="openBlogModal(${post.id})">
            <div class="blog-image">
                <img src="${post.image}" alt="${post.title}">
            </div>
            <div class="blog-content">
                <div class="blog-meta">
                    <span><i class="fas fa-user"></i> ${post.author}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(post.date)}</span>
                </div>
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <a href="#" class="read-more" onclick="event.stopPropagation(); openBlogModal(${post.id})">
                    Read More <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `).join('');
}

// Load Destinations
function loadDestinations() {
    const container = document.getElementById('destinationsGrid');
    
    container.innerHTML = destinations.map(dest => `
        <div class="destination-card" onclick="openDestinationModal(${dest.id})">
            <div class="destination-bg">
                <img src="${dest.image}" alt="${dest.name}">
            </div>
            <div class="destination-info">
                <h3>${dest.name}</h3>
                <p>${dest.description}</p>
            </div>
        </div>
    `).join('');
}

// Load Guides
function loadGuides() {
    const container = document.getElementById('guidesGrid');
    
    container.innerHTML = guides.map(guide => `
        <div class="guide-card">
            <div class="guide-avatar">
                <img src="${guide.image}" alt="${guide.name}">
            </div>
            <h3>${guide.name}</h3>
            <p class="specialty">${guide.specialty}</p>
            <p>${guide.bio}</p>
            <div class="guide-rating">
                ${'⭐'.repeat(Math.floor(guide.rating))} ${guide.rating}
            </div>
            <button class="contact-guide-btn" onclick="contactGuide('${guide.name}')">
                Contact Guide
            </button>
        </div>
    `).join('');
}

// Load Stories
function loadStories() {
    const container = document.getElementById('storiesGrid');
    
    container.innerHTML = travelStories.map(story => `
        <div class="blog-card">
            <div class="blog-image">
                <img src="${story.image}" alt="${story.title}">
            </div>
            <div class="blog-content">
                <div class="blog-meta">
                    <span><i class="fas fa-user"></i> ${story.author}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(story.date)}</span>
                </div>
                <h3>${story.title}</h3>
                <p>${story.excerpt}</p>
                <a href="#" class="read-more">
                    Read More <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `).join('');
}

// Modal Functions
function openBlogModal(postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (!post) return;
    
    const modal = document.getElementById('blogModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = post.title;
    modalBody.innerHTML = `
        <img src="${post.image}" alt="${post.title}" class="modal-image">
        <div class="blog-meta">
            <span><i class="fas fa-user"></i> ${post.author}</span>
            <span><i class="fas fa-calendar"></i> ${formatDate(post.date)}</span>
            <span><i class="fas fa-tag"></i> ${post.category}</span>
        </div>
        <div style="margin: 2rem 0;">
            ${post.content.split('\n\n').map(para => `<p>${para}</p>`).join('')}
        </div>
        
        <div class="comments-section">
            <h3>Comments</h3>
            <div class="comment">
                <div class="comment-author">Ravi Kumar</div>
                <div class="comment-text">Great article! Very informative and helpful for planning my trip.</div>
            </div>
            <div class="comment">
                <div class="comment-author">Sneha Pai</div>
                <div class="comment-text">Loved this place! The pictures don't do justice to its beauty.</div>
            </div>
            
            <form class="comment-form" onsubmit="submitComment(event)">
                <textarea placeholder="Leave a comment..." required></textarea>
                <button type="submit">Post Comment</button>
            </form>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function openDestinationModal(destId) {
    const dest = destinations.find(d => d.id === destId);
    if (!dest) return;
    
    const modal = document.getElementById('blogModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = dest.name;
    modalBody.innerHTML = `
        <img src="${dest.image}" alt="${dest.name}" class="modal-image">
        <h3>About</h3>
        <p>${dest.details}</p>
        
        <h3>How to Reach</h3>
        <p>Located in Mangaluru, this destination is easily accessible by local transport. Auto-rickshaws and city buses are readily available from all parts of the city.</p>
        
        <h3>Best Time to Visit</h3>
        <p>The best time to visit is between October and March when the weather is pleasant. Early mornings and evenings are ideal for beach destinations.</p>
        
        <h3>Tips for Visitors</h3>
        <p>• Carry water and sunscreen<br>
        • Respect local customs and traditions<br>
        • Try local food from nearby eateries<br>
        • Hire a local guide for better experience</p>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('blogModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.getElementById('blogModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Filter Blog Posts
function filterBlog() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    
    let filtered = blogPosts;
    
    if (category !== 'all') {
        filtered = filtered.filter(post => post.category === category);
    }
    
    if (searchTerm) {
        filtered = filtered.filter(post => 
            post.title.toLowerCase().includes(searchTerm) ||
            post.excerpt.toLowerCase().includes(searchTerm) ||
            post.content.toLowerCase().includes(searchTerm)
        );
    }
    
    const container = document.getElementById('blogPosts');
    
    if (filtered.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 3rem;">No posts found matching your criteria.</p>';
        return;
    }
    
    container.innerHTML = filtered.map(post => `
        <div class="blog-card" onclick="openBlogModal(${post.id})">
            <div class="blog-image">
                <img src="${post.image}" alt="${post.title}">
            </div>
            <div class="blog-content">
                <div class="blog-meta">
                    <span><i class="fas fa-user"></i> ${post.author}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(post.date)}</span>
                </div>
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <a href="#" class="read-more" onclick="event.stopPropagation(); openBlogModal(${post.id})">
                    Read More <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `).join('');
}

// Form Submissions
function subscribeNewsletter(event) {
    event.preventDefault();
    const successMsg = document.getElementById('newsletterSuccess');
    successMsg.classList.add('show');
    event.target.reset();
    
    setTimeout(() => {
        successMsg.classList.remove('show');
    }, 3000);
}

function submitStory(event) {
    event.preventDefault();
    const successMsg = document.getElementById('storySuccess');
    successMsg.classList.add('show');
    event.target.reset();
    
    setTimeout(() => {
        successMsg.classList.remove('show');
    }, 3000);
}

function submitContact(event) {
    event.preventDefault();
    const successMsg = document.getElementById('contactSuccess');
    successMsg.classList.add('show');
    event.target.reset();
    
    setTimeout(() => {
        successMsg.classList.remove('show');
    }, 3000);
}

function submitComment(event) {
    event.preventDefault();
    alert('Comment posted successfully!');
    event.target.reset();
}

function contactGuide(guideName) {
    alert(`Thank you for your interest! Our team will connect you with ${guideName} shortly.`);
}

// Utility Functions
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Add search on Enter key
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                filterBlog();
            }
        });
    }
});