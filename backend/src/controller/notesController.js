import note from '../model/Note.js';

export const getAllNotes = async (_,res) =>{ //use _ for not used parameter.
    try
    {
        const notes = await note.find().sort({createNote:-1}); //find for fetch all data. also use condition.. 
                                        // sort.createdNode -1 will sort in desc. order(newest first)
        res.status(200).json(notes);
    }
    catch(e)
    {
        console.log("Error In Fetching All Data : ",e);
        res.status(500).json({message:"Internal Server Error."});
    }
}

export const getNoteById = async (req,res) =>{
     try
    {
        const notes = await note.findById(req.params.id); //findById for fetch specific data.
        if(!notes) return res.status(404).json({message:"Note Not Found"});
        res.status(200).json(notes);
    }
    catch(e)
    {
        console.log("Error In Fetching All Data : ",e);
        res.status(500).json({message:"Internal Server Error."});
    }
}

export const createNote = async (req,res) => {
    try
    {
        const {title,content} = req.body;
        const newNote = new note({title,content});
        
        await newNote.save();

       
        res.status(201).json(newNote);
    }
    catch(e)
    {
        console.log("Error In Create Note : ",e);
        res.status(500).json({message:"Internal Server Error."});
    }
}

export const updateNote = async (req,res) =>{
   try
    {
        const {title,content} = req.body;
        const updateNote = await note.findByIdAndUpdate(req.params.id,{title,content},{new:true});

        if(!updateNote) return res.status(404).json({message:"Note Not Found"});

        res.status(200).json({message:"Note Update successfuly"});
    }
    catch(e)
    {
        console.log("Error In Update Note : ",e);
        res.status(500).json({message:"Internal Server Error."});
    }
}

export const deleteNote = async (req,res) => 
{
    try
    {
        const deleteNode = await note.findByIdAndDelete(req.params.id);

        if(!deleteNode) return res.status(404).json({message:"Note Not Found"});

        res.status(200).json({message:"Note Delete successfuly"});
    }
    catch(e)
    {
        console.log("Error In Delete Note : ",e);
        res.status(500).json({message:"Internal Server Error."});
    }
}