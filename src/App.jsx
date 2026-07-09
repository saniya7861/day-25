import React from 'react'
import MyButton from './MyButton'
import { AppBar, Box, Button, Card, CardContent, Container, Grid, Toolbar, Typography } from '@mui/material'
import { motion, scale } from 'motion/react'
function App() {
  return (
    <>
    {/*Navbar*/}
    <AppBar position='static'>
<Toolbar>
  <Typography variant='h6'sx = {{flexGrow:1}}>
    CodeSchool
  </Typography>
  <Button color='inherit'>Home</Button>
  <Button color='inherit'>Courses</Button>
  <Button color='inherit'>Conntact</Button>
  

</Toolbar>

    </AppBar>
    {/*HeroSection*/}
    <Box
    component={motion.div}
    initial={{opacity:0}}
    animate={{opacity:1}}
    transition={{duration:1}}
     sx={{backgroundColor:" #245383",color:"white",py:10,textAlign:"center"}}>
      <Container>
        <Typography 
        component={motion.h1}
        initial={{opacity:0,y:-40}}
        animate={{opacity:1,y:0}}
        transition={{duration:0.8}}
         variant="h3" fontWeight="bold" gutterBottom>
          Learn react with MUI

        </Typography>
        <Typography
        component={motion.p}
        initial={{opacity:0,y:30}}
        animate={{opacity:1,y:0}}
        transition={{duration:1,delay:0.5}}
         variant='h6' sx={{mb:4}}>
          Build Beautiful website faster with ready-made components
        </Typography>
        <Button 
        component={motion.button}
        initial={{scale:0}}
        animate={{scale:1}}
        transition={{duration:0.5,delay:0.6}} 
        whileHover={{scale:1.5}}
        whileTap={{scale:0.85}}
         variant = "contained" color = "secondary" 
        size="large">Get Started</Button>
      </Container>
    </Box>
    <Container sx ={{py:8}}>
      
<Typography variant = "h4" textAlign="center" fontWeight="bold" mb={5}>
Why Choose Us?
</Typography>
<Grid container rowSpacing={{xs:1}}columnSpacing={{xs:1,sm:2,md:3}}>
  <Grid item xs={12} md={4}>
    <Card
    component={motion.div}
    initial={{opacity:0,y:80,scale:0.9}}
    whileInView={{opacity:1,y:0,scale:1}}
    exit={{opacity:0,y:80,scale:0.9}}
    viewport={{once:false,amount:0.4}}
    transition={{duration:0.6,delay:0.2}}
    
    >
      <CardContent>
        <Typography variant ="h5" fontWeight="bold">
          Easy Learning

        </Typography>
        <Typography sx={{mt:2}}>
Beginner Friendly material UI Training
        </Typography>
      </CardContent>
      </Card> 

  </Grid>
   <Grid item xs={12} md={4}>
    <Card 
    component={motion.div}
    initial={{opacity:0,y:80,scale:0.9}}
    whileInView={{opacity:1,y:0,scale:1}}
    exit={{opacity:0,y:80,scale:0.9}}
    viewport={{once:false,amount:0.4}}
    transition={{duration:0.6,delay:0.4}}
    >
      <CardContent>
        <Typography variant ="h5" fontWeight="bold">
          Fast UI

        </Typography>
        <Typography sx={{mt:2}}>
Beginner Friendly material UI Training
        </Typography>
      </CardContent>
      </Card> 

  </Grid>
 <Grid item xs={12} md={4}>
    <Card
     component={motion.div}
    initial={{opacity:0,y:80,scale:0.9}}
    whileInView={{opacity:1,y:0,scale:1}}
    exit={{opacity:0,y:80,scale:0.9}}
    viewport={{once:false,amount:0.4}}
    transition={{duration:0.6,delay:0.6}}
    >
      <CardContent>
        <Typography variant ="h5" fontWeight="bold">
          Easy Learning

        </Typography>
        <Typography sx={{mt:2}}>
Beginner Friendly material UI Training
        </Typography>
      </CardContent>
      </Card> 

  </Grid>


</Grid>
    </Container>
    <Box sx = {{backgroundColor:"#111",color:"white", py:3,textAlign:"center",}}>
<Typography>&copy; Gyandeep.All The Best

</Typography>
    </Box>
    </>
  )
}

export default App
