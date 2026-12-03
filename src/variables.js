function getVariableDefinitions() {
	return {
		current_page: { name: 'Current Active Slide Number' },
		total_pages: { name: 'Total Presentation Slides' },
		slide_text: { name: 'Formatted Slide Display (e.g. 4 / 28)' },
		blackout: { name: 'Audience Screen Blackout Active (true/false)' },
		whiteout: { name: 'Audience Screen Whiteout Active (true/false)' },
		status: { name: 'Connection Status (Connected/Disconnected)' },
	}
}

module.exports = function (self) {
	self.setVariableDefinitions(getVariableDefinitions())
}

module.exports.getVariableDefinitions = getVariableDefinitions
