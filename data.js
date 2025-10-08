export const posts = [
    {
        id: 1,
        name: "Vincent van Gogh",
        username: "StarryPainter", 
        location: "Zundert, Netherlands",
        avatar: "./images/A1.png",
        post: "./images/P1.png",
        likes: 21492,
        comment: "Felt the swirling cosmos tonight and had to put it on canvas. The night is more alive and richly colored than the day.",
        isLiked: false,
        allComments: [
            { username: "RealistHeart", text: "The raw power in this is undeniable, Vincent. A true feeling." }, 
            { username: "DutchMaster", text: "The texture of that brushwork is magnificent." } 
        ]
    },
    {
        id: 2,
        name: "Gustave Courbet",
        username: "RealistHeart", 
        location: "Ornans, France",
        avatar: "./images/A2.png",
        post: "./images/P2.png",
        comment: "Let the Academy paint angels. I will paint the truth of our people, the hardship etched into their backs.",
        likes: 12502,
        isLiked: false,
        allComments: [
            { username: "StarryPainter", text: "The honesty in this is crushing. I can feel the weight of their labor." }, 
        ]
    },
    {
        id: 3,
        name: "Joseph Ducreux",
        username: "ExpressiveBrush", 
        location: "Paris, France",
        avatar: "./images/A3.png",
        post: "./images/P3.png",
        comment: "Felt dapper. Might reveal the true character of a courtier later. #Physiognomy",
        likes: 15137,
        isLiked: false,
        allComments: [
            { username: "StarryPainter", text: "Such a lively expression! You've captured a fleeting moment." }, 
            { username: "RealistHeart", text: "A bold pose. You show them as they are, Ducreux." } 
        ]
    },
    {
        id: 4,
        name: "Rembrandt",
        username: "DutchMaster", 
        location: "Amsterdam, Netherlands",
        avatar: "./images/A4.png",
        post: "./images/P4.png",
        comment: "The commission for Captain Banninck Cocq's company is finally coming together. So many figures, so much movement. The light is the key.",
        likes: 35870,
        isLiked: false,
        allComments: [
            { username: "StarryPainter", text: "Incredible use of light and shadow!" }, 
            { username: "RenaissanceMind", text: "A masterful composition. You've captured not just their likenesses, but their actions."} 
        ]
    },
    {
        id: 5,
        name: "Leonardo da Vinci",
        username: "RenaissanceMind", 
        location: "Florence, Italy",
        avatar: "./images/A5.png",
        post: "./images/P5.png",
        comment: "She's smiling, I think.",
        likes: 987654,
        isLiked: false,
        allComments: [
            { username: "ExpressiveBrush", text: "An intriguing expression. A physiognomist's dream! What secrets does that smile hold?" }, 
            { username: "DutchMaster", text: "The subtlety in the light around the corners of the mouth and eyes is revolutionary, Maestro." } 
        ]
    }
];