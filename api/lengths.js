export default function handler(req, res) {
    if (req.method === 'POST') {
        const { strings } = req.body;
        if (!Array.isArray(strings)) {
            return res.status(400).json({ error: "Expected 'strings' to be an array." });
        }
        const lengths = strings.map(s => s.length);
        res.status(200).json({ lengths });
    } else {
        res.status(405).json({ message: "Only POST method is allowed." });
    }
}
