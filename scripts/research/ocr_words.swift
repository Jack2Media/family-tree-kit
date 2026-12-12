// Read the words on record images and newspaper cuttings with Apple's Vision framework (on the Mac, free, nothing leaves it).
// From the first tree built this way, 17 Nov 2026. Good on print, poor on handwriting.
// Usage: ocr_words <image> [<image> ...]  ->  one JSON object per image on stdout:
// {"file": path, "w": px, "h": px, "words": [{"t": text, "c": confidence, "b": [x, y, w, h]}]}  (boxes top-left origin, 0..1)
// Build: swiftc -O ocr_words.swift -o ~/family-tree/tools/bin/ocr_words
import Foundation
import Vision
import AppKit

func ocr(_ path: String) -> [String: Any]? {
    guard let img = NSImage(contentsOfFile: path),
          let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { return nil }
    let req = VNRecognizeTextRequest()
    req.recognitionLevel = .accurate
    req.usesLanguageCorrection = false          // names, not dictionary words
    req.recognitionLanguages = ["en-GB", "en-US"]
    req.minimumTextHeight = 0.006
    let handler = VNImageRequestHandler(cgImage: cg, options: [:])
    do { try handler.perform([req]) } catch { return nil }
    var words: [[String: Any]] = []
    for obs in req.results ?? [] {
        guard let cand = obs.topCandidates(1).first else { continue }
        let s = cand.string
        s.enumerateSubstrings(in: s.startIndex..<s.endIndex, options: .byWords) { sub, range, _, _ in
            guard let sub = sub, let box = try? cand.boundingBox(for: range)?.boundingBox else { return }
            words.append(["t": sub, "c": Double(cand.confidence),
                          "b": [box.minX, 1 - box.maxY, box.width, box.height].map { (round($0 * 10000) / 10000) }])
        }
    }
    return ["file": path, "w": cg.width, "h": cg.height, "words": words]
}

for p in CommandLine.arguments.dropFirst() {
    if let r = ocr(p), let d = try? JSONSerialization.data(withJSONObject: r), let line = String(data: d, encoding: .utf8) {
        print(line)
    } else {
        print("{\"file\": \"\(p)\", \"error\": true}")
    }
}
