// Drawing tutorials configuration
// To add a new tutorial:
// 1. Add images to images/[tutorial-name]/ folder (step1.svg, step2.svg, etc.)
// 2. Add the tutorial object below
// 3. Add a card in index.html with data-tutorial="[tutorial-name]"

const tutorials = {
    cat: {
        title: "How to Draw a Cat",
        steps: [
            {
                image: "images/cat/step1.svg",
                text: "Draw a big circle for the head"
            },
            {
                image: "images/cat/step2.svg",
                text: "Add two pointy triangles on top for ears"
            },
            {
                image: "images/cat/step3.svg",
                text: "Draw two dots for eyes and a small triangle for the nose"
            },
            {
                image: "images/cat/step4.svg",
                text: "Add a curved smile and whiskers - three lines on each side"
            },
            {
                image: "images/cat/step5.svg",
                text: "Draw an oval body below the head"
            },
            {
                image: "images/cat/step6.svg",
                text: "Add four legs and a curved tail. You did it!"
            }
        ]
    },
    flower: {
        title: "How to Draw a Flower",
        steps: [
            {
                image: "images/flower/step1.svg",
                text: "Draw a small circle in the center"
            },
            {
                image: "images/flower/step2.svg",
                text: "Draw 5 or 6 oval petals around the circle"
            },
            {
                image: "images/flower/step3.svg",
                text: "Draw a long line down from the flower for the stem"
            },
            {
                image: "images/flower/step4.svg",
                text: "Add two curved lines from the stem for leaves"
            },
            {
                image: "images/flower/step5.svg",
                text: "Add details in the center and leaf veins"
            },
            {
                image: "images/flower/step6.svg",
                text: "Beautiful! Color your flower bright and beautiful!"
            }
        ]
    },
    smiley: {
        title: "How to Draw a Smiley Face",
        steps: [
            {
                image: "images/smiley/step1.svg",
                text: "Draw a big circle"
            },
            {
                image: "images/smiley/step2.svg",
                text: "Draw two circles for eyes"
            },
            {
                image: "images/smiley/step3.svg",
                text: "Draw a big smile!"
            },
            {
                image: "images/smiley/step4.svg",
                text: "Perfect! Color it bright yellow!"
            }
        ]
    },
    star: {
        title: "How to Draw a Star",
        steps: [
            {
                image: "images/star/step1.svg",
                text: "Draw a point going up"
            },
            {
                image: "images/star/step2.svg",
                text: "Add a point on the right"
            },
            {
                image: "images/star/step3.svg",
                text: "Add a point on the bottom right"
            },
            {
                image: "images/star/step4.svg",
                text: "Add a point on the bottom left"
            },
            {
                image: "images/star/step5.svg",
                text: "Add the last point on the left"
            },
            {
                image: "images/star/step6.svg",
                text: "Awesome! Color your star golden!"
            }
        ]
    }
};