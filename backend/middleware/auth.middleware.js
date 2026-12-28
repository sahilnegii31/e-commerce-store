const jwt = require('jsonwebtoken');

const verifyToken = (req , res , next) => {
    try{
        const token = req.cookies.token;
        if(!token){
            return res.status(404).json({
                message : "Access Denied not token provided"
            })
        }
        const decoded = jwt.verify(token , process.env.JWT_SECRET);
        req.user = decoded ;
    
        next();
    }catch (error){
        return req.status(401).json({
            message : "Invalid or Expired Token",
            error : error.message
        })
    }
};

module.exports = verifyToken ;