const express = require(`express`)
const router = express.Router()

const { Session } = require('../models/Session');


router.post('/new',async (req,res) => {
    try {
      
        const session= req.body
        await Session.create(session);
        res.status(200).send({
            message:"Succesfuly created",
        });

    } catch (error) {
        res.status(500).send({
            message:"an error occured during adding new session",
            error,
    });
        
    }

});

router.get('/',async(req,res) => {
    try {
        const listOfSession = await Session.findAll();
            res.status(200).json(listOfSession)
    
        } catch (error) {
        res.status(500).send({
            message:"an error occured while retrieving session data",
            error,
        });
    }
});
router.get('/',async(req,res) => {
    try {
      //get the id
      const id = req.params.id;
      const {name,type} = req.body
      //update to db
      const updateSession = await Session.update(
        {
            name: name,
            type: type
        },
        {where: {id:id}}
      )
      console.log(updateSession)
      res.status(200).send({
        message:"Succesfully update"
      });

        } catch (error) {
        res.status(500).send({
            message:"an error occured while retrieving session data",
            error,
        });
    }
});

module.export = router;