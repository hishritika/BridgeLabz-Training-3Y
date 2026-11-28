$(document).ready(function () {

    // Helper function to build a new blog post <article> element
    function createPostElement(title, content, isFeatured) {
        const $article = $("<article></article>").addClass("blog-post");
        if (isFeatured) {
            $article.addClass("featured-post");
        }

        const displayTitle = isFeatured ? "[Featured] " + title : title;
        const $titleEl = $("<h3></h3>").addClass("post-title").text(displayTitle);
        const $contentEl = $("<p></p>").addClass("post-content").text(content);

        $article.append($titleEl, $contentEl);
        return $article;
    }

    // 5. Dynamically highlight posts containing the entered keyword
    function applyKeywordHighlight() {
        const keyword = $("#keywordInput").val().trim().toLowerCase();

        $(".blog-post").each(function () {
            const $post = $(this);
            const postText = $post.text().toLowerCase();

            if (keyword !== "" && postText.includes(keyword)) {
                $post.addClass("keyword-highlight");
            } else {
                $post.removeClass("keyword-highlight");
            }
        });
    }

    // Allow clicking any post to mark it as the target post for adding tags
    $("#blogPostsList").on("click", ".blog-post", function () {
        $(".blog-post").removeClass("selected-post");
        $(this).addClass("selected-post");
    });

    // 1. "Add New Post" -> append a new post to the bottom of the list using .append()
    $("#addPostBtn").click(function () {
        const title = $("#postTitleInput").val().trim();
        const content = $("#postContentInput").val().trim();

        if (title === "" || content === "") {
            alert("Please enter both post title and content.");
            return;
        }

        const $newPost = createPostElement(title, content, false);
        $("#blogPostsList").append($newPost);

        $("#postTitleInput").val("");
        $("#postContentInput").val("");
        applyKeywordHighlight();
    });

    // 2. "Prepend Featured Post" -> insert a featured post at the top using .prepend()
    $("#prependFeaturedBtn").click(function () {
        const title = $("#postTitleInput").val().trim();
        const content = $("#postContentInput").val().trim();

        if (title === "" || content === "") {
            alert("Please enter both post title and content.");
            return;
        }

        const $featuredPost = createPostElement(title, content, true);
        $("#blogPostsList").prepend($featuredPost);

        $("#postTitleInput").val("");
        $("#postContentInput").val("");
        applyKeywordHighlight();
    });

    // 3. "Remove Last Post" -> delete the last blog post element using .last().remove()
    $("#removeLastBtn").click(function () {
        const $posts = $("#blogPostsList .blog-post");
        if ($posts.length === 0) {
            alert("No blog posts left to remove.");
            return;
        }
        $posts.last().remove();
    });

    // 4a. Add tag BEFORE post content using jQuery .before()
    $("#addTagBeforeBtn").click(function () {
        const tagText = $("#tagInput").val().trim();
        if (tagText === "") {
            alert("Please enter a tag name.");
            return;
        }

        const $targetPost = $(".blog-post.selected-post").length
            ? $(".blog-post.selected-post")
            : $(".blog-post").first();

        const $tagBadge = $("<span></span>").addClass("post-tag").text(tagText);
        $targetPost.find(".post-content").before($tagBadge);
        $("#tagInput").val("");
    });

    // 4b. Add tag AFTER post content using jQuery .after()
    $("#addTagAfterBtn").click(function () {
        const tagText = $("#tagInput").val().trim();
        if (tagText === "") {
            alert("Please enter a tag name.");
            return;
        }

        const $targetPost = $(".blog-post.selected-post").length
            ? $(".blog-post.selected-post")
            : $(".blog-post").first();

        const $tagBadge = $("<span></span>").addClass("post-tag").text(tagText);
        $targetPost.find(".post-content").after($tagBadge);
        $("#tagInput").val("");
    });

    // Trigger dynamic keyword highlighting on button click and real-time typing
    $("#highlightKeywordBtn").click(applyKeywordHighlight);
    $("#keywordInput").keyup(applyKeywordHighlight);

    $("#clearHighlightBtn").click(function () {
        $("#keywordInput").val("");
        $(".blog-post").removeClass("keyword-highlight");
    });

});