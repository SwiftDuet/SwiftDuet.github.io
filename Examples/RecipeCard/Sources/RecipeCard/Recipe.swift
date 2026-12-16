struct Recipe: Codable, Equatable {
    var title: String
    var steps: [String]
}

// MARK: The card

extension Recipe {
    // The recipe as a page, for the paper
    var card: String {
        let lines = steps.map { "<li>\($0)</li>" }
        return """
        <!doctype html>
        <title>\(title)</title>
        <style>
          @page { size: A5; margin: 15mm }
          body { font: 14pt Georgia, serif }
        </style>
        <h1>\(title)</h1>
        <ol>\(lines.joined())</ol>
        """
    }
}
