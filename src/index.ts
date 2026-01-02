import express from "express"
import { z } from "zod"
export const app = express();
app.use(express.json());

const suminput = z.object({
    val1: z.number(),
    val2: z.number(),
})
app.post("/sum", (req, res) => {
    const parsedResponse = suminput.safeParse(req.body);

    if (!parsedResponse.success) {
        return res.status(411).json({
            message: "Input incorrect"
        })
    }

    const answer = parsedResponse.data.val1 + parsedResponse.data.val2;
    res.json({
        answer
    })
});

app.get("/sum", (req, res) => {
    const parsedResponse = suminput.safeParse({
        val1: Number(req.headers["val1"]),
        val2: Number(req.headers["val2"]),
    })
    if (!parsedResponse.success) {
        return res.status(411).json({
            message: "Incorrect inputs"
        });
    }
    const answer = parsedResponse.data.val1 + parsedResponse.data.val2;
    res.json({
        answer
    })
})

//above , endpoints get and post are doing the same work
//todo : add endpoints for multiply , divide 

app.post("/divide", (req, res) => {
    const parsedResponse = suminput.safeParse(req.body);
    if (!parsedResponse.success) return res.status(411).json({
        message: " incorrect inputs"
    });
    if (parsedResponse.data.val2 == 0) return res.status(422).json({
        message: "values which are dividing cannot be 0"
    });
    const ans = parsedResponse.data.val1 / parsedResponse.data.val2;
    res.json({
        ans
    });
})

//mult
app.post("/mult", (req, res) => {
    const parsedResponse = suminput.safeParse(req.body);
    if (!parsedResponse.success) {
        return res.status(422).json({
            message: "Incorrect inputs"
        });
    }
    const ans = parsedResponse.data.val1 * parsedResponse.data.val2;
    res.json({
        ans
    });
})