import connectedPeople from "../Models/connected-person-model.js"
import sendEmail from "../services/EmailBrevo.js";
import { readFileContent } from "../services/fileContentReaded.js";

export const connectedPeopleController = async (req, res) => {
    try {
        const result = await connectedPeople.find();
        if (!result) res.status(400).json({ message: "No Peopele Connected" });
        res.status(200).json({ message: "founded people", allPeople: result })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }

}
export const saveConnectedPeopleData=async (req,res) => {
    try {
        const{name,message,email,subject}=req.body;
         if (!name || !email || !subject || !message) {
      return res.status(400).json({
      message: "Please fill all fields",
    });
  }
   let htmlContent = await readFileContent(
      "../template/contactEmailTemplate.html"
    );

    const result=await connectedPeople.create({name,message,subject,email
    })
    const emailResponse = await sendEmail({
      to: email,
      subject,
      name,
      html: htmlContent,
    });
     res.status(200).json({message:'Data sent Successfully'}) 
    
    } catch (error) {
        res.status(500).json({message:error.message})
    }

    
}
// export const EmailSend = async (req, res) => {
//   const { name, email, subject, message } = req.body;

//   if (!name || !email || !subject || !message) {
//     return res.status(400).json({
//       message: "Please fill all fields",
//     });
//   }

//   try {
//     let htmlContent = await readFileContent(
//       "../template/contactEmailTemplate.html"
//     );

//     htmlContent = htmlContent
//       .replaceAll("{{name}}", name)
      

//     const emailResponse = await sendEmail({
//       to: email,
//       subject,
//       name,
//       html: htmlContent,
//     });

//     return res.status(200).json({
//       message: "Email sent successfully",
//       data: emailResponse,
//     });
//   } catch (error) {
//     console.error("Email sending error:", error);

//     return res.status(500).json({
//       message: error.message,
//     });
//   }
// };