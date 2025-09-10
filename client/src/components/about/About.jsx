
import { Box, styled, Typography, Link } from '@mui/material';
import { GitHub, Instagram, Email } from '@mui/icons-material';

const Banner = styled(Box)`
    background-image: url(https://media.istockphoto.com/id/1402604850/photo/the-word-about-us-on-wooden-cubes-business-communication-and-information.jpg?s=612x612&w=0&k=20&c=Oc2HZUPVJRXFsjTwKVgWY_ddWrKeQUG0KCyKUGef-ig=);
    width: 100%;
    height: 50vh;
    display: flex;
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    margin: auto;
`;


const Wrapper = styled(Box)`
    padding: 20px;
    & > h3, & > h5 {
        margin-top: 50px;
    }
`;

const Text = styled(Typography)`
    color: #878787;
`;

const About = () => {

    return (
        <Box>
            <Banner/>
            <Wrapper>
                <Typography variant="h3">ABOUT THE PAGE</Typography>
                <Text variant="h5">

Welcome to blogging platform, your go-to platform for insightful stories, expert advice, and a community-driven space for discovering new perspectives. Whether you're an aspiring writer, an established blogger, or a curious reader, our platform is designed to inspire, inform, and empower voices from all walks of life.

 Our Mission
At [Blog Name], we believe that everyone has a story worth sharing. Our mission is to amplify diverse voices and foster meaningful conversations. We strive to provide an inclusive space where creativity meets authenticity, empowering our users to write, read, and engage in a way that connects and resonates.

### What We Offer
- **A Community of Writers**: Connect with like-minded individuals and build your network in a vibrant, supportive environment.
- **User-Friendly Blogging Tools**: Simplified, intuitive tools to help you craft compelling content, whether you’re a novice or a seasoned writer.
- **Engaging Content**: Explore articles, essays, and think pieces on a wide range of topics, from lifestyle and wellness to technology, culture, and beyond.
- **Learning Resources**: Access guides, tips, and workshops to hone your writing skills and learn the ins and outs of building a successful blog.

### Our Values
- **Creativity**: We celebrate innovation and encourage our users to think outside the box.
- **Authenticity**: Honesty and genuine storytelling are at the heart of what we do.
- **Community**: Building connections and fostering relationships among readers and writers is our priority.
- **Diversity**: We welcome voices from all backgrounds to contribute and share unique perspectives.

### Join Us
Ready to share your story or discover new ideas? Join [Blog Name] today and become a part of our dynamic community. Start blogging, engage with other writers, or simply enjoy a wealth of content created by passionate individuals worldwide. 

Thank you for being part of [Blog Name]—where every story matters.
                    <Box component="span" style={{ marginLeft: 5 }}>
                        <Link href="https://github.com/kunaltyagi9" color="inherit" target="_blank"><GitHub /></Link>
                    </Box>
                </Text>
                <Text variant="h5">
                    Need something built or simply want to have chat? Reach out to me on
                    <Box component="span" style={{ marginLeft: 5 }}>
                        <Link href="https://www.instagram.com/codeforinterview/" color="inherit" target="_blank">
                            <Instagram />
                        </Link>
                    </Box>  
                        or send me an Email 
                        <Link href="mailto:codeforinterview@gmail.com?Subject=This is a subject" target="_blank" color="inherit">
                            <Email />
                        </Link>.
                </Text>
            </Wrapper>
        </Box>
    )
}

export default About;
