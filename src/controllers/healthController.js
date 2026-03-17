function health(req, res){
    res.status(200).json({
        status: "ok",
        uptime: ProcessingInstruction.uptime(),
        timestap: Date.now()
    });
}

module.exports = {health};