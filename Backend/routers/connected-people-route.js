import express from 'express'
import { connectedPeopleController, EmailSend, saveConnectedPeopleData } from '../controllers/connected-people-controllers.js'
const router=express.Router()
router.get('/allpeople',connectedPeopleController)
router.post('/saveuserdata',saveConnectedPeopleData)
router.post('/email',EmailSend)
export default router