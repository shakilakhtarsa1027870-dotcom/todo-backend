import todoSchema from "../model/todoSchema.js"

export const createTodo = async(req, res)=>{
    try {
        const {title} = req.body
        const data = await todoSchema.create({title})
        if(data){
            return res.status(201).json({
                status:true,
                message:"Todo created successfully",
                data
            })
        }
    } catch (error) {
        return res.status(400).json({
                status:false,
                message:"Todo not created",
                data
            })
        
    }
}


export const getAll = async(req, res)=>{
    try {
        const data = await todoSchema.find({})
        if(data){
            return res.status(200).json({
                status:true,
                message:"Todo fetched successfully",
                data
            })
        }
    } catch (error) {
        return res.status(400).json({
                status:false,
                message:"Todo not fetched",
                data
            })
        
    }
}