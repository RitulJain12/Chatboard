const {GoogleGenAI}=require('@google/genai');
 require('dotenv').config();
const ai=new GoogleGenAI({apiKey:"AIzaSyB2N9zgVTb349vTZMrB_ElzesuQ8ReJ92s"});

async function GenerateContent(ques) {
    const response=await ai.models.generateContent({
        model:"gemini-2.0-flash",
        contents:ques,
    })
     console.log(response.text);
    return response.text;
}

module.exports=GenerateContent;