const ADJECTIVES = [
	"brilliant",
	"bouncy",
	"caffeinated",
	"cheeky",
	"cosmic",
	"dapper",
	"dramatic",
	"fearless",
	"glorious",
	"jazzy",
	"legendary",
	"mighty",
	"nimble",
	"peculiar",
	"radiant",
	"snazzy",
	"speedy",
	"splendid",
	"unstoppable",
	"whimsical",
] as const;

const NOUNS = [
	"alpaca",
	"badger",
	"capybara",
	"croissant",
	"disco",
	"dumpling",
	"falcon",
	"gecko",
	"llama",
	"marmot",
	"narwhal",
	"otter",
	"pancake",
	"penguin",
	"pickle",
	"puffin",
	"raccoon",
	"rocket",
	"toaster",
	"wombat",
] as const;

export function createArtifactId() {
	const random = crypto.getRandomValues(new Uint32Array(2));
	const adjective = ADJECTIVES[random[0] % ADJECTIVES.length];
	const noun = NOUNS[random[1] % NOUNS.length];
	const uniqueId = crypto.randomUUID().replaceAll("-", "");

	return `${adjective}-${noun}-${uniqueId}`;
}
